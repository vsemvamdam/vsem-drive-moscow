"""Join independently transcribed housing facts to OSM parent IDs, without mutating geometry."""
import json, csv, hashlib
from pathlib import Path
root=Path(__file__).resolve().parents[1]
reports=root/'reports'
data=root/'public/data'
reg={b['id']:b for b in csv.DictReader((reports/'buildings-register.csv').open(encoding='utf-8-sig'),delimiter=';') if b['zone']=='core'}
houses={p for y in json.loads((data/'yards.json').read_text('utf8'))['yards'] if y['id'].startswith('D') for p in y['buildings']}
records={}
def put(id,year,n,url,date=None,method='каталог домов',note=''):
    b=reg[id]
    parent=int(float(b['outlineLevels'])) if b['outlineLevels'] else None
    maximum=max((int(float(x)) for x in b['levels'].split(',') if x), default=None)
    def compare(a):return 'нет данных' if not a or not n else 'совпало' if a==n else 'конфликт'
    records[id]=dict(address=b['address'],year=year,levels=n,source=url,date=date,method=method,osmParent=parent,osmMax=maximum,
      levelStatus=compare(parent),sectionStatus=compare(maximum),footprint='нет независимой геометрии',visual='нет отдельной сверки',
      visualSource='',photoDate=None,confidence='нет полной сверки фасадов',note=note)
# Street summaries include exactly numbered premises. The date belongs to the
# individual linked card only where the card itself carried an update date.
oss='https://ossdoc.ru/mkd/moskva/moskva/'
for street,items in [
 ('karamyshevskaya-nab',[
 ('w332119494',2014,25,'34'),('w332119495',2014,18,'36'),('r6574622',2006,22,None),
 ('r6575532',2006,30,'48-k2'),('r6552080',2006,27,'48-k3'),('r6572565',1961,9,'50'),
 ('r6566123',2001,20,'56'),('r6575531',2002,27,'56-k1'),('r1753222',1961,9,'58'),
 ('w421292446',2016,20,'60'),('r6578046',2000,18,'60-k1'),('r6543728',2000,25,None),('r6544953',1961,9,'66')]),
 ('salyama-adilya-ul',[('r6572566',1961,9,'1-46'),('w144647114',2011,40,None)]),
 ('narodnogo-opolcheniya-ul',[('r9239855',2014,25,None),('w27559443',1976,9,None),('w27520826',1994,17,None),
 ('r1957304',2012,24,None),('r10017969',2022,52,None),('r10017970',2022,62,None),('r10017968',2022,57,None)])]:
    for id,year,n,slug in items:
        put(id,year,n,oss+street+('-'+slug if slug else ''),'2026-11-01' if slug else None,'OSSDoc · ФРТ и ГИС ЖКХ')
for id,y,n,code in [
 ('r3989037',1983,16,7660624),('w144647102',1986,16,7660672),('r6539103',1997,22,7660995),
 ('r6527379',2014,16,9081182),('w27558991',1997,16,7661007),('r6502586',1961,9,7661080),('r6502585',1961,9,7661096),
 ('r14469864',2010,20,7708747),('r1957314',2006,13,7749743),('w144647122',2011,32,7749781),
 ('w436533153',1961,5,8224319),('w89148371',1961,5,8225226),('w27520829',1939,7,8225229),
 ('w723171492',2018,21,9363866),('r2498557',2005,20,9362771)]:
    put(id,y,n,'https://domdata.ru/dom/'+str(code),method='ДомДата')
put('r1957301',2008,23,'https://prawdom.ru/dom.php?hm=marshalazhukova77_41')
put('r3989039',None,17,'https://dominfo.ru/dom/marshala-jukova-37-2')
put('r1957307',None,17,'https://dominfo.ru/dom/marshala-jukova-43-3')
put('w27558964',1961,5,'https://nashdom.info/building/d-962905')
put('w897368425',1962,5,'https://openaddress.ru/houses/c5d0ab7a-fbf5-4169-91d0-8264dd6e7fe0')
put('w52443415',2001,2,'https://openaddress.ru/houses/f13b9028-535a-45c6-8b32-3601273b3d92',note='Проверить учёт мансарды.')
put('w185849936',None,3,'https://www.cian.ru/rent/suburban/333020063/',method='объявление')
put('w185849933',None,3,'https://msk.n1.ru/view/120900975/',method='объявление')
put('w723171493',None,21,'https://realty.yandex.ru/offer/3428792357480388608/',method='объявление',note='Слабое свидетельство, в ЦИАН упоминаются 19 этажей. https://www.cian.ru/dom/moskva-prospekt-marshala-zhukova-dom-39ak1-3687108/')
put('r14468985',2022,21,'https://elitnoe.ru/complexes/958-zhk-wellton-gold',method='карточка комплекса')
put('r17738152',None,6,'https://www.cian.ru/sale/flat/332005945/',method='объявление',note='Апартаменты, в ЕИСЖС №46552 комплекс гостиничный. Ввод 08.08.2023. Число квартирных этажей может не отражать технические.')
assert houses==set(records),(houses-set(records),set(records)-houses)
put('r1317304',None,None,'https://uzao.aif.ru/news/sobyanin-xirurgiceskii-korpus-gkb-67-im-voroxobova-otkryt-posle-rekonstrukcii',method='сообщение об открытии',note='Хирургический корпус после реконструкции, проверить облицовку.')
put('r7565015',None,None,'https://niioz.ru/upload/iblock/c25/c2545098c72ddd0e5ae88d8904300252.pdf#page=1','2023-04',method='Московская медицина',note='Криволинейная внешняя стена, цветные панели. Раскладка и перепады уровней не проверены.')
def photo(id,description,url):
    records[id].update(visual=description,visualSource=url)
photo('r6574622','Уличный торец, два светлых нижних этажа и вертикальная полоса лоджий.','https://ardera.ru/karamishevskaya-48')
photo('r6575532','Вид с набережной. Белые закруглённые эркеры разделены полосами красного кирпича.','https://ardera.ru/karamishevskaya-48')
photo('r6566123','Уличный вид. Тёмные рамы, светлые лоджии и тонкие межэтажные пояса.','https://ardera.ru/karamishevskaya-56')
photo('r6575531','Соседний ступенчатый корпус с закруглённым остеклением. Привязка по силуэту и взаимному положению.','https://ardera.ru/karamishevskaya-56')
records['r6552080']['note']='В общем виде попадает только часть группы. Индивидуального внешнего вида с подтверждённым номером нет.'
records['r6575532']['note']='По секциям 22, на контуре 28, в каталоге 30. Утверждать точную высоту силуэта нельзя.'
for id in ['w27558964','w436533153']:
    records[id]['note']='Участник программы реновации. Дата фактического сноса к концу 2026 года не установлена.'
summary={'housingCandidates':len(houses),'housingAddressComparisons':len(houses&set(records)),'partialStreetViews':sum(bool(r['visualSource']) for r in records.values()),'fullFacadeReviews':0}
for key in ('levelStatus','sectionStatus'):
    summary[key]={s:sum(records[k][key]==s for k in houses) for s in ['совпало','конфликт','нет данных']}
dest=data/'facades.json'
dest.write_text(json.dumps(dict(facades=records,summary=summary),ensure_ascii=False,separators=(',',':')),'utf8')
with (reports/'facades.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.DictWriter(f,fieldnames=['id','housing',*next(iter(records.values()))],delimiter=';')
    w.writeheader()
    for key in sorted(records,key=lambda k:records[k]['address']): w.writerow(dict(id=key,housing=key in houses,**records[key]))
print(summary)
summary['sha256']=hashlib.sha256(dest.read_bytes()).hexdigest()
(reports/'facade-summary.json').write_text(json.dumps(summary,indent=2,ensure_ascii=False),'utf-8')
