(function(root){const sample=`Kohl Spitz 1,03
Auberginen 2,62
Banane lose 1,74
Apfel Pink Lady 1,28
Apfel grün 0,50
Möhren 1kg 1,59
Bio Mini Romana 2Stk 1,69
Staudensellerie 0,99
Zuckermais gekocht 1,99
Trauben Mix 2,99
Bio Gurken 1,29
Clementinen 1,79
Zwiebeln rot 1,11
Zwiebeln gelb 1,99
Bio Champignons 1,89
Bio Broccoli 2,49
Kartof.mehr.koch 2kg 2,39
Lauch-zwiebel 0,49
Paprika Mix 2,59
Dr. Oetker Speciale 1,77
Dr. Oetker Diavolo 1,77
McCain Pommes Golden 2,99
Butterschinken 2,19
Blattsalat 0,89
Mettwurst 1,99
Spaghetti 0,69 x 2 1,38
Preisvorteil -0,20
Kölln Honig Nuss 3,79
Sonnenblumenöl 1,89
Kondensmilch 10% 0,89 x 2 1,78
Bio-Eier OKT 10er 3,99
Sonnenmais 1,99
Thunfischsteak Sonn. 1,29 x 2 2,58
Wasser still 0,29 x 6 1,74
Pfand 0,25 EM 0,25 x 6 1,50
RFA Orangensaft 100% 1,39
Milchbrötchen 1,85
Preisvorteil -0,16
Küchentücher 3-lagig 2,65
Safa Rinderhack 8,79
zu zahlen 79,01`;const edeka=`EDEKA Hundrieser
42551 Velbert
Frühkartoffeln 2,99 A
G&G Nacken-St 4,49 € x 2 8,98 A
G&G Rec. Toil.Pap 2,55 B
Laugen-Brioche 2,29 A
Bio E.Tomaten St. 0,69 A
G&G Tomatenmark 0,89 A
E.Regio.JB Beins. 10,99 A
Iglo Fischstäbch. 4,99 A
B.O Weizenbag 1,49 € x 2 2,98 A
Harry Anno 1688 2,49 A
Softlan Weichspü. 1,59 B
Bananen Chiquita 2,33 A
G&G Vollwaschpulv. 3,35 B
Pos.anz: 15
SUMME € 47,11
Datum: 30.12.2026`;
const cents=x=>Math.round(Number(x.replace(',','.'))*100);
function parse(text){let items=[],total=null,payment=null,ended=false,warnings=[],expectedQty=null;for(let raw of text.split(/\n/)){let line=raw.trim().replace(/^[|©\\]+\s*/, '').replace(/[\\|]+$/,'').trim().replace(/[ÀÁàá]\s*\d?$/,' A');const count=line.match(/^pos[. ]?(?:anz|en)\s*:\s*(\d+)/i);if(count){expectedQty=Number(count[1]);ended=true;continue;}let m=line.match(/(-?\d+[,.]\d{2})(?:\s*[AB])?\s*$/i);if(/^(summe|zu zahlen|total|amount due)\b/i.test(line)){if(m)total=cents(m[1]);ended=true;continue;}if(/^(mastercard|mas\s*[‘’']?ercard|karte|barzahlung|betrag eur|bet\s*ag eur)\b/i.test(line)){if(m)payment=cents(m[1]);ended=true;continue;}if(/kundenbeleg|^pos[. ]?anz|^mwst|^zahlung erfolgt/i.test(line)){ended=true;continue;}if(ended||!m||/EUR\/kg|^\d|^EUR|^MWST|^tel\b|^www\.|^datum|^uhrzeit/i.test(line))continue;let name=line.slice(0,m.index).trim(),value=cents(m[1]);if(!name)continue;let q=name.match(/\s+(\d+[,.]\d{2})\s*€?\s*[x×]\s*(\d+)$/i),qty=q?Number(q[2]):1;if(q)name=name.slice(0,q.index);if(/^preisvorteil/i.test(name)&&items.length){items[items.length-1].discount=(items[items.length-1].discount||0)+value;continue;}if(value>=0&&qty>0){let price=q?cents(q[1]):value;if(price*qty!==value)warnings.push('Check quantity: '+name);items.push({name,qty,price,lineTotal:value,deposit:/^pfand/i.test(name)});}}if(total===null)total=payment;else if(payment!==null&&payment!==total)warnings.push('Payment differs from total');let sum=items.reduce((a,i)=>a+i.lineTotal+(i.discount||0),0);const qty=items.reduce((a,i)=>a+i.qty,0);if(expectedQty!==null&&qty!==expectedQty)warnings.push('Quantity mismatch: '+qty+' / '+expectedQty);return {items,total,sum,warnings,qty,expectedQty,valid:total!==null&&total===sum&&items.length>0&&!warnings.length};}
root.Receipt={sample,edeka,parse};})(typeof window==='undefined'?globalThis:window);
