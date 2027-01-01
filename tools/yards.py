"""VSEM yards. Analyst-defined groups from entrances, building shells and playgrounds.
The group table does not depend on routability. Every street/service junction is
inventoried separately. An entry is one candidate journey to one yard, not proof
of lawful or real-world access.
"""
import collections,csv,json,math
import networkx as nx
from shapely import Point,LineString,Polygon,box,union_all
from shapely.ops import substring
from geo import area,root,xy,ll
pub=root/'public/data'
out=root/'reports'
def read(p):return json.loads(p.read_text('utf8'))
def save(p,obj,pretty=None):p.write_text(json.dumps(obj,ensure_ascii=False,indent=pretty,separators=(',',':')),'utf8')
def table(p,rows):
    if not rows:return
    with p.open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.DictWriter(f,fieldnames=rows[0].keys(),delimiter=';');w.writeheader();w.writerows(rows)
R=read(pub/'roads.json')
B=read(pub/'buildings.json')['buildings']

# Reference points are within the individual court, not its entrance.
# Trips (street/service junction, interior observed way, desired station)
# are independent of building assignments. The station will be projected
# onto the named line, never connected by a fabricated edge.
groups=[]
def group(name,members,p,*trips,notes='',ped=''):
    groups.append((name,members.split(),p,trips,notes,ped))
group('Карамышевский пр., 7 · корпуса 1–3','w185849933 w185849936 w52443415',(-743,-436),
 (1965329814,159978561,-775,-475),(1965317678,159978561,-713,-439))
group('Маршала Жукова, 59 · внутренний двор','r2498557',(-430,-422),
 (1965300672,185850014,-429,-419))
group('Карамышевская наб., 66','r6544953',(-434,-304),
 (1965296896,197524204,-458,-299),(304929000,197524206,-431,-304),(331338446,197524206,-431,-304))
group('Маршала Жукова, 57','r6502585',(-385,-330),
 (2077486903,197524202,-384,-337),(304929000,197524200,-412,-337),(331338446,197524200,-412,-337))
group('Маршала Жукова, 55','r6502586',(-335,-380),
 (2077501026,197525810,-337,-362),(1085599649,197525810,-335,-369))
group('Карамышевская наб., 62 к1 и 60 к1','r6543728 r6578046',(-388,-242),
 (264891878,197525199,-369,-232),(268913076,197525555,-320,-214),(331338578,197525555,-320,-214))
group('Карамышевская наб., 60 и 58','w421292446 r1753222',(-312,-190),
 (268913076,24743961,-306,-214),(331338578,24743961,-306,-214),(11514045888,1239424078,-260,-214))
group('Маршала Жукова, 51','w27558991',(-225,-320),
 (1085599608,93587282,-231,-327),(1085599666,93587283,-186,-325),(1085599648,93587281,-281,-339),(1085599649,93587281,-275,-343))
group('Карамышевская наб., 56 и 56 к1','r6566123 r6575531',(-240,-96),
 (1033489517,197528459,-237,-95),(1033492726,197528460,-192,-69))
group('Карамышевская наб., 50','r6572565',(-204,-32),
 (1033492726,197527553,-207,-32),(1085599666,441076209,-179,-78),(2077509765,441076209,-179,-78))
group('Карамышевская наб., 48 · корпус 2','r6575532',(-139,35),
 (264891881,419780658,-144,32),(1033486595,419780658,-126,52))
group('Карамышевская наб., 48 · корпус 3','r6552080 r6575532',(-45,21),
 (2077552766,419780658,-38,14),notes='Между корпусами 2 и 3 в базе есть ворота access=no. Проезд сквозь них не планируется.')
group('Карамышевская наб., 48 к1 и Саляма Адиля, 1/46','r6574622 r6572566',(-83,98),
 (264891882,1216605365,-86,112),(1033486595,419780658,-111,97),notes='Два подхода разделены воротами access=no.')
group('Маршала Жукова, 49','r6527379',(-43,-281),
 (1085599689,421550461,-67,-290),(331338488,421550461,-34,-282),(1085599672,421550461,-71,-291))
group('Саляма Адиля, 9 · корпуса 1 и 2','w436533153 w27558964',(-8,-159),
 (2077504609,197526239,-39,-184),(2077527201,197526240,-11,-148),(331338547,197526240,22,-138))
group('Маршала Жукова, 47','r6539103',(52,-253),
 (1965291745,185850011,55,-236),(1965299326,185850011,40,-282))
group('Саляма Адиля, 2 к1','w144647114',(107,-40),
 (264894674,1086803517,105,-40),(1581683571,1086803517,121,-36))
group('Саляма Адиля, 2А','r17738152',(135,-8),
 (6981737485,1293771680,126,-11),(11993037650,1293771680,162,-3))
group('Маршала Жукова, 41 и 43 к2','r1957301 r1957314',(254,-158),
 (1581685264,144647406,195,-176),(1581683434,144647128,274,-123))
group('Маршала Жукова, 43 к3 и 39 к6','r1957307 r14469864',(258,-58),
 (1581683434,144647128,260,-67),(1581683571,144647370,178,-82))
group('Маршала Жукова, 39 к1','w144647102',(345,-212),
 (1581685246,144647146,320,-219),(1581685240,144647146,353,-210),(1581685212,144647146,366,-207),(9957388134,144647146,390,-201))
group('Голландский дом · Маршала Жукова, 39А к1 и к2','w723171492 w723171493',(344,-154),
 ped='park',notes='Пешеходный двор-парк между корпусами. Доступ автомобилей спецслужб не проверен.')
group('Маршала Жукова, 35 к1 и 37 к2','r3989037 r3989039',(510,-134),
 (302119313,144647405,492,-172),(1581685065,144647405,520,-165),(1581684994,144647392,541,-130),(1015634154,144647405,538,-162),(1581685243,144647349,450,-90))
group('Маршала Жукова, 43 к5','w144647122',(425,-47),
 (2202312707,144647139,431,-71),notes='Въезд с Народного Ополчения. Выезд по одностороннему участку на круговой перекрёсток.')
group('Wellton Towers · Народного Ополчения, 15','r10017968 r10017969 r10017970',(527,-37),
 ped='podium',notes='Приватный двор на стилобате. Наружный подъезд по периметру. Лифты и проход на крышу не смоделированы.')
group('Wellton Gold · Народного Ополчения, 13','r14468985',(435,44),
 (2202312707,144647140,435,46))
group('Народного Ополчения, 11 и 7 к3','r1957304 w27520826',(491,90),
 (2202312707,722690360,535,92),(7441800491,722690360,502,126),(2202312707,722690360,538,82,"gate"))
group('Народного Ополчения, 9 · корпуса 2–4','w89148371 w27520829 w897368425',(472,222),
 (7441800491,185786742,473,233),(2202312707,185786742,480,209),(7441800491,185786742,473,233,"gate"),(2202312707,185786742,480,209,"gate"))
group('Народного Ополчения, 5 к2 и 3','w27559443 r9239855',(493,348),
 (7441800491,660708095,495,320),(1033263591,1086989996,517,386))
group('Карамышевская наб., 34 и 36','w332119494 w332119495',(376,457),
 (1033263591,1086989987,345,461),(7441800491,1086989987,439,452))


building={i['parent']:i for i in B if i['zone']=='core' and i['kind'] in ('apartments','terrace','house','residential','semidetached_house','detached','dormitory')}
covered=set(p for _,bs,*_ in groups for p in bs)
# Contact points shared in OSM. No planar intersection splitting.
ways={r['id']:r for r in R['roads']}
P={}
street=nx.DiGraph()
service=nx.DiGraph()
walk=nx.Graph()
for r in R['roads']:
    P.update(zip(r['nodes'],r['pts']))
    g=walk if not r['drive'] else service if r['kind'] in ('service','living_street','track') else street
    for a,b in zip(r['nodes'],r['nodes'][1:]):
        d=math.dist(P[a],P[b])
        if d<1e-4:continue
        if r['oneway']>=0:g.add_edge(a,b,r=r,d=d)
        if r['oneway']<=0:g.add_edge(b,a,r=r,d=d)
gates={q['node']:q for q in R['barriers'] if q.get('node') and q['kind'] in ('gate','chain','lift_gate','bollard','block','swing_gate')}
denied={'private','permit','military','no','emergency'}
restricted=lambda q:q['access'] in denied or q.get("restrictedZone",False)
portals=set(street)&set(service)
main=max(nx.weakly_connected_components(street),key=len)
def legal(a,b,n):
    for rel in R['restrictions']:
        if rel['via']!=n or rel['from']!=a['baseId']:continue
        if rel['rule'].startswith('no_') and rel['to']==b['baseId'] and a!=b:return False
        if rel['rule'].startswith('only_') and rel['to']!=b['baseId']:return False
    return True
free=service.copy()
free.remove_nodes_from(n for n,q in gates.items() if not q.get('virtual'))
free.remove_edges_from((a,b) for a,b,d in service.edges(data=True) if restricted(d['r']))
strict=free.copy()
strict.remove_nodes_from(gates)
def shortest(G,n,m):
    if n not in G or m not in G:return None
    try:return nx.shortest_path(G,n,m,weight='d')
    except nx.NetworkXNoPath:return None
def target(r,hint):
    a,b=min(zip(r['nodes'],r['nodes'][1:]),key=lambda ab:LineString([P[ab[0]],P[ab[1]]]).distance(Point(hint)))
    l=LineString([P[a],P[b]])
    s=l.project(Point(hint))
    if s<=.5:return a
    if s>=l.length-.5:return b
    pt=tuple(round(v,3) for v in l.interpolate(s).coords[0])
    k='target_'+str(pt)
    P[k]=pt
    for g in service,free,strict:
        for u,v in ((a,b),(b,a)):
            if g.has_edge(u,v):
                g.add_edge(u,k,r=r,d=math.dist(P[u],pt))
                g.add_edge(k,v,r=r,d=math.dist(pt,P[v]))
    return k
def direction(a,b):return math.atan2(P[b][1]-P[a][1],P[b][0]-P[a][0])
def turn(u,v):return math.atan2(math.sin(v-u),math.cos(v-u))
def approach(n,leg,leave=False):
    # Touch 20 m of the real street centreline. Keep turns legal and prefer the
    # shallower approach, breaking ties in favour of the right turn.
    G=street if leave else street.reverse(copy=False)
    choices=[]
    for t,attr in G[n].items():
        road=attr['r']
        inc=service[leg][n]['r'] if leave else service[n][leg]['r']
        if not (legal(inc,road,n) if leave else legal(road,inc,n)):continue
        if restricted(road):continue
        beta=turn(direction(leg,n),direction(n,t)) if leave else turn(direction(t,n),direction(n,leg))
        chain=[n,t];d=attr['d']
        while d<20:
            nxt=sorted(((abs(turn(direction(chain[-2],chain[-1]),direction(chain[-1],u))),u)for u in G[chain[-1]] if u not in chain and not restricted(G[chain[-1]][u]['r'])))
            if not nxt:break
            k=nxt[0][1]
            d+=G[chain[-1]][k]['d']
            chain.append(k)
        if d<10:continue
        line=substring(LineString([P[q] for q in chain]),0,min(d,20))
        points=[list(map(lambda v:round(v,3),p))for p in line.coords]
        choices.append((abs(beta)+(.35 if beta<0 else 0)+(20-line.length)*.1,points if leave else points[::-1],road['id']))
    if not choices:return [],None
    return min(choices)[1:]
def legs(ns):
    return [(a,b,service[a][b]['r'])for a,b in zip(ns,ns[1:])]
def trip(ident,portal,way,x,z,variant="standard"):
    portal=str(portal)
    dest=target(ways['w'+str(way)],(x,z))
    nodes=None
    for graph in ((strict,free,service) if variant=="standard" else (free,service)):
        nodes=shortest(graph,portal,dest)
        if nodes:break
    ep=dict(id=ident,variant=variant,node=portal,p=P[portal],path=[],roads=[],free=False,strict=False,access='нет связного пути',gates=[])
    if not nodes or len(nodes)<2:return ep
    before,streetid=approach(portal,nodes[1])
    if not before:
        ep.update(access='нет разрешённого подхода');return ep
    path=before+[P[n] for n in nodes[1:]]
    route=legs(nodes)
    ep.update(path=path,street=streetid,streetName=ways[streetid]['name'] or 'местная улица',length=round(LineString(path).length,2))
    if ident.startswith('N') and any(r['oneway'] for _,_,r in route):return ep
    if any(r['oneway'] for _,_,r in route) or ident.startswith('D24-'):
        # One-way loop around 43 k5 is traversed east -> west, exiting at the roundabout.
        exits=[]
        for end in sorted(portals):
            if math.dist(P[end],P[dest])>275:continue
            if end==portal:continue
            if ident.startswith('D24-') and end!='1581683282':continue
            for graph in free,service:
                omit=set(nodes[:-1])
                g=nx.subgraph_view(graph,filter_node=lambda n:n not in omit)
                ex=shortest(g,dest,end)
                if not ex:continue
                after,exStreet=approach(end,ex[-2],True)
                if not after:continue
                outpath=[P[n]for n in ex[:-1]]+after
                exits.append((LineString(outpath).length,ex,outpath,exStreet))
                break
        if not exits:
            ep.update(access='нет отдельного выезда');return ep
        _,ex,outpath,exStreet=min(exits)
        ep.update(exit=outpath,exitStreet=exStreet,exitNode=ex[-1],exitLength=round(LineString(outpath).length,2))
        route.extend(legs(ex))
        nodes.extend(ex[1:])

    gateList=[gates[n] for n in nodes if n in gates]
    block=[q['id'] for q in gateList if not q.get('virtual')]+[r['id']for _,_,r in route if restricted(r)]
    ep.update(roads=list(dict.fromkeys(r['id'] for a,b,r in route)),gates=[q['id']for q in gateList],free=not block,strict=not gateList and not block,blocked=block,access='ограничение' if block else 'ворота · открытие условно' if gateList else 'право проезда неизвестно')
    if portal not in main:
        ep.update(free=False,strict=False,access='вне основной уличной сети')
    return ep
def foot(p):
    target=min(walk,key=lambda n:math.dist(P[n],p))
    if math.dist(P[target],p)>14:return {'status':'Нет привязки к пешеходному уровню'}
    distances,paths=nx.single_source_dijkstra(walk,target,weight='d')
    links=[n for n in paths if n in free or n in main]
    if not links:return {'status':'Нет соединения пешеходной сети'}
    n=min(links,key=lambda n:distances[n])
    pp=paths[n][::-1]
    return dict(path=[P[n]for n in pp],length=round(distances[n],2),gates=[gates[n]['id']for n in pp if n in gates],status='связь в графе, проход на месте не проверен')
yards=[]
for idx,(name,buildings,p,trips,notes,ped) in enumerate(groups,1):
    ident=f'D{idx:02d}'
    entries=[trip(f'{ident}-{j:02d}',*t) for j,t in enumerate(trips,1)]
    yes=[e for e in entries if e['free']]
    if yes:
        best=min(yes,key=lambda e:(not e['strict'],math.dist(e['path'][-1],p)))
        p=best['path'][-1]
    status='пешеходный двор' if ped else 'кандидат · доступ не проверен' if yes else 'подъезд требует уточнения'
    yard=dict(id=ident,name='Двор '+ident+' · '+name,p=p,buildings=buildings,addresses=[building[h]['address']for h in buildings],entries=entries,status=status,notes=[notes] if notes else [],pedestrian=ped or None)
    if not yes:yard['walk']=foot(p) if ped!='podium' else {'status':'приватная крыша, подъём не моделируется'}
    yards.append(yard)
    print(ident,name,[(int(e.get('length',0)),('S' if e['strict'] else 'F' if e['free'] else e['access']),e.get('exitLength',''))for e in entries])
print('Uncovered',set(building)-covered)





# Northern housing clusters are preliminary. Group adjacent entrance points
# independently of the existence of a road. Keep the original D01-D30 IDs.
from shapely import STRtree
byparent=collections.defaultdict(list)
for b in B:
    if b['parent'] not in covered and b['parent'] in building:byparent[b['parent']].append(b)
def reference(parts):
    doors=[d['p'] for b in parts for d in b['doors'] if d['kind']!='garage']
    if not doors:return Point(parts[0]['origin'])
    return Point(min(doors,key=lambda p:sum(math.dist(p,q) for q in doors)))
refs={h:reference(parts) for h,parts in byparent.items()}
# Published N and Q identifiers bind existing local corrections to the same addresses.
legacy=read(root/'data/area/yard-groups.json')
previous={parent for group in legacy.values() for parent in group}
assert previous<=refs.keys(), previous-refs.keys()
blocks=[]
for h,pt in sorted(refs.items(),key=lambda x:(x[1].y,x[1].x)):
    if h in previous:continue
    available=[(pt.distance(c),i) for i,(c,hs) in enumerate(blocks) if pt.distance(c)<60 and len(hs)<4 and all(pt.distance(refs[n])<79 for n in hs)]
    if available:blocks[min(available)[1]][1].append(h)
    else:blocks.append((pt,[h]))
# Restrict automatic return paths to bidirectional driveways.
walkable=free.copy()
walkable.remove_edges_from([(a,b) for a,b,u in walkable.edges(data=True) if u['r']['oneway'] or u['r'].get('tunnel')])
starts=sorted(main & portals & set(walkable))
lines={r['id']:LineString(r['pts'])for r in ways.values()if r['drive']and r['kind'] in ('service','living_street')and not r['oneway']and not restricted(r) and not r['tunnel'] and r.get('layer',0)==0}
allids=list(lines);index=STRtree(list(lines.values()))
def candidates(hs):
    opts={}
    for h in hs:
        source=refs[h]
        for j in index.query(source,predicate='dwithin',distance=58):
            key=allids[j];line=lines[key];road=ways[key]
            if line.length<5:continue
            station=max(2.7,min(line.length-2.7,line.project(source)))
            # Short driveways ending at an entrance should retain a full car length.
            p=line.interpolate(station)
            oknodes=[v for v in road['nodes'] if v in walkable]
            if not oknodes:continue
            dest=min(oknodes,key=lambda z:p.distance(Point(P[z])))
            lengths,paths=nx.single_source_dijkstra(walkable,dest,cutoff=170,weight='d')
            for portal in sorted(lengths.keys() & portals & main):
                if portal not in lengths:continue
                chain=paths[portal][::-1]
                distD=Point(P[portal]).distance(p)
                if distD<14 or distD>145:continue
                if any(q in portals for q in chain[1:-1]):continue
                if any(q in gates and not gates[q].get('virtual') for q in chain):continue
                val=source.distance(p)+.16*lengths[portal]+8*sum(n in gates for n in chain)+.085*distD
                k=(portal,key)
                if k not in opts or opts[k][0]>val:opts[k]=val,(portal,key[1:],round(p.x,3),round(p.y,3))
    choices=sorted(opts.values())
    return choices
all_groups=[(k,refs[hs[0]],hs) for k,hs in legacy.items()]
next_e=max((int(k[1:]) for k in legacy if k.startswith('E')),default=0)+1
all_groups.extend((f'E{n:03d}',center,hs) for n,(center,hs) in enumerate(blocks,next_e))
for ident,center,hs in all_groups:
    entries=[]
    for cost,params in candidates(hs)[:18]:
        if any(str(params[0])==q['node']for q in entries):continue
        ep=trip(ident+'-%02d'%(len(entries)+1),*params)
        if not ep['free']or not ep['path'] or len(ep['path'])<3 or ep['length']>240:continue
        if any(math.dist(a,b)<.015 for a,b in zip(ep['path'],ep['path'][1:])):continue
        entries.append(ep)
        if len(entries)>=2:break
    labels=[building[h]['address']or h for h in hs]
    yard=dict(id=ident,name='Подход '+ident+' · '+' / '.join(labels),p=entries[0]['path'][-1] if entries else list(center.coords[0]),buildings=hs,addresses=labels,entries=entries,status=('Север' if ident.startswith('N') else 'Расширение')+' · автоматическая группировка',notes=['Путь по схеме проездов. Границы двора и право въезда не подтверждены.'],pedestrian=None)
    yards.append(yard)
    covered.update(hs)
print('Northern candidates',len(blocks),'groups from',len(byparent),'residential footprints',flush=True)

assert covered==set(building), 'Жилые здания изменились. Сверьте группы по картам заново.'
shells=collections.defaultdict(list)
doors={}
for b in B:
    if b['parent'] in covered:
        shells[b['parent']].append(Polygon(b['ring'],b.get('holes',[])).buffer(0))
        for q in b['doors']:doors[q['id']]=(q['p'],b['parent'])
shells={h:union_all(gs) for h,gs in shells.items()}
plays={q['id']:Polygon(q['pts']).buffer(0) for q in R['sites']if q['kind']=='playground' and len(q['pts'])>=3}
features={q['id']:LineString(q['pts']) for q in R['roads']if q['drive'] and q['kind']in ('service','living_street','track')}
# Every cell is evaluated by actual footprint intersection, separately from
# the availability of mapped service lines.
# Preserve the stable order of source features when querying the spatial index.
def spatial_query(mapping,predicate='intersects'):
    ids=list(mapping)
    index=STRtree(list(mapping.values()))
    return lambda cell:[ids[j] for j in sorted(index.query(cell,predicate=predicate))]
shell_query=spatial_query(shells)
play_query=spatial_query(plays)
road_query=spatial_query(features)
door_query=spatial_query({k:Point(p) for k,(p,h) in doors.items()},'covers')
yard_query=spatial_query({q['id']:Point(q['p']) for q in yards},'covers')
home_yards=collections.defaultdict(list)
for q in yards:
    for h in q['buildings']:home_yards[h].append(q['id'])
cells=[]
for x in range(math.floor(area.bounds[0]/100)*100,math.ceil(area.bounds[2]/100)*100,100):
    for z in range(math.floor(area.bounds[1]/100)*100,math.ceil(area.bounds[3]/100)*100,100):
        c=box(x,z,x+100,z+100).intersection(area)
        if c.area<=0:continue
        homes=shell_query(c)
        play=play_query(c)
        near_ids=set(yard_query(c))
        for h in homes:near_ids.update(home_yards[h])
        yd=[q['id'] for q in yards if q['id'] in near_ids]
        nearDoors=door_query(c)
        roads=road_query(c)
        comment='Сверить назначение площадки' if play and not yd else 'Проверить подход из соседней ячейки' if yd and not roads else 'Есть жилая группа' if yd else 'Нет жилого контура в базе'
        cells.append(dict(x=x,z=z,m2=round(c.area,2),homes=homes,yards=yd,doors=nearDoors,playgrounds=play,roads=roads,note=comment))
assert abs(sum(c['m2']for c in cells)-area.area)<.0051*len(cells)
table(out/'yards-grid.csv',cells)
entries=[e for q in yards for e in q['entries']]
registry=[]
edge=area.buffer(30)
housing_ids=list(shells)
housing_index=STRtree(list(shells.values()))
for n in sorted(portals):
    p=Point(P[n])
    if not edge.covers(p):continue
    nearest=housing_ids[min(housing_index.query_nearest(p))]
    directions=sorted(set(d['r']['id'] for _,_,d in service.edges(n,data=True)))
    serving=[e['id'] for e in entries if e['node']==n]
    leaving=[e['id'] for e in entries if e.get('exitNode')==n]
    status='в реестре' if serving else 'выезд' if leaving else 'нет исходящего направления' if not directions else 'кандидат для сверки'
    if not serving and not leaving and directions and all(restricted(ways[w]) for w in directions): status='ограниченная территория'
    registry.append(dict(node=n,p=P[n],roads=directions,arrivals=serving,departures=leaving,nearest=nearest,distance=round(shells[nearest].distance(p),1),status=status))
table(out/'yards-portals.csv',registry)
obs=[(q['id'],(Point(q['pts'][0]) if len(q['pts'])==1 else LineString(q['pts'])).buffer(q['radius'])) for q in R['barriers'] if not q.get('virtual') and q.get('radius') and q['layer']==0]
obs += [(q['id'],Polygon(q['ring'],q['holes']))for q in B if q['base']<1.6]
obb=STRtree([g for _,g in obs])
def pathclearance(path):
    return [(obs[j][0],round(path.distance(obs[j][1]),2)) for j in obb.query(path,predicate='dwithin',distance=1.1)]
for q in yards:
    q['doors']=sorted(n for n,(p,h)in doors.items() if h in q['buildings'])
    q['source']='OSM + оценка по входам' if q['id'][0]!='D' else 'OSM + ручная группировка'
    q['date']=R['osm']['timestamp_osm_base'][:10]
    for e in q['entries']:
        if not e['free']:continue
        assert e['node'] in main
        assert e['p'] in e['path']
        assert e['path'][-1]==e.get('exit',[e['path'][-1]])[0]
        lines=[ways[w] for w in e['roads']]
        assert not any(restricted(w)for w in lines)
        assert not any(w['oneway']for w in lines) or e.get('exit')
        route=LineString(e['path']+e.get('exit',[]))
        e['clearanceWarnings']=pathclearance(route)
        if e['clearanceWarnings']:print(e['id'],e['clearanceWarnings'])
table(out/'yards-routes.csv',[dict(yard=q['id'],id=e['id'],name=q['name'],node=e['node'],road=e.get('street'),onward_m=e.get('length'),exit_m=e.get('exitLength'),strict=e['strict'],free=e['free'],gates=e['gates'],access=e['access'],clearance=e.get('clearanceWarnings',[])) for q in yards for e in q['entries']])
table(out/'yards-register.csv',[dict(id=q['id'],name=q['name'],p=q['p'],buildings=q['buildings'],doors=q['doors'],entries=[e['id']for e in q['entries']],free=sum(e['free'] for e in q['entries']),strict=sum(e['strict'] for e in q['entries']),status=q['status'],notes=q['notes'])for q in yards])
summary=dict(yards=len(yards),homes=len(covered),doors=len(doors),grid=len(cells),potentialCells=[(c['x'],c['z']) for c in cells if c['playgrounds'] and not c['yards']],area_m2=round(area.area,1),entries=len(entries),uniqueStreetNodes=len({e['node']for e in entries}),modes={mode:{'routes':sum(e[mode] for e in entries),'yards':sum(any(e[mode] for e in q['entries'])for q in yards)} for mode in ('free','strict')},portals=collections.Counter(q['status']for q in registry),pedestrian=[q['id'] for q in yards if q['pedestrian']],noRoute=[q['id']for q in yards if not any(e['free'] for e in q['entries'])],blocked=[e['id']for e in entries if not e['free']])
print(summary)
save(out/'yards-summary.json',summary,2)
save(pub/'yards.json',dict(yards=yards,cells=cells,summary=summary))
