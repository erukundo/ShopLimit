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
function parse(text){let items=[],total=null,payment=null,ended=false,warnings=[],expectedQty=null,corrections=[];for(let raw of text.split(/\n/)){let line=raw.trim().replace(/^[|©\\]+\s*/, '').replace(/[\\|]+$/,'').trim().replace(/[ÀÁàá]\s*\d?$/,' A');const count=line.match(/^(?:[A-Z]{1,2}\s+)?pos[. ]*(?:anz|an|en)\s*:\s*(\d+)/i);if(count){expectedQty=Number(count[1]);ended=true;continue;}let m=line.match(/(-?\d+[,.]\d{2})(?:\s*[AB])?\s*$/i);if(/^(summe|zu zahlen|total|amount due)\b/i.test(line)){if(m&&total===null)total=cents(m[1]);ended=true;continue;}if(/^(mastercard|mas\s*[‘’']?ercard|karte|barzahlung|betrag eur|bet\s*ag eur)\b/i.test(line)){if(m)payment=cents(m[1]);ended=true;continue;}if(/kundenbeleg|^pos[. ]?anz|^mwst|^zahlung erfolgt/i.test(line)){ended=true;continue;}if(ended||/EUR\/kg|^\d|^EUR|^MWST|^tel\b|^www\.|^datum|^uhrzeit/i.test(line))continue;let repaired=false;if(!m&&/\d+[,.]\d{2}\s*[48]$/.test(line)){m=line.match(/(-?\d+[,.]\d{2})\s*[48]$/);repaired=!!m;}if(!m)continue;let name=line.slice(0,m.index).trim(),value=cents(m[1]);if(!name||!/[\p{L}]/u.test(name))continue;let q=name.match(/\s+(\d+[,.]\d{2})\s*€?\s*[x×]\s*(\d+)$/i),qty=q?Number(q[2]):1;if(q)name=name.slice(0,q.index);if(/^preisvorteil/i.test(name)&&items.length){items[items.length-1].discount=(items[items.length-1].discount||0)+value;continue;}if(value>=0&&qty>0){let price=q?cents(q[1]):value;if(price*qty!==value)warnings.push('Check quantity: '+name);items.push({name,qty,price,lineTotal:value,deposit:/^pfand/i.test(name)});if(repaired)corrections.push({name,value,raw:raw.trim()});}}if(total===null)total=payment;else if(payment!==null&&payment!==total)warnings.push('Payment differs from total');let sum=items.reduce((a,i)=>a+i.lineTotal+(i.discount||0),0);const qty=items.reduce((a,i)=>a+i.qty,0);if(expectedQty!==null&&qty!==expectedQty)warnings.push('Quantity mismatch: '+qty+' / '+expectedQty);if(corrections.length&&(total===null||sum!==total||!/(?:\d[,.]\d{2}\s*[ABÀÁ])\s*$/im.test(text)))warnings.push('Unverified OCR price suffix corrections');return {items,total,sum,warnings,corrections,qty,expectedQty,valid:total!==null&&total===sum&&items.length>0&&!warnings.length};}
function detectStore(text){const lines=text.split(/\r?\n/);const brands={lidl:'Lidl',edeka:'EDEKA',aldi:'ALDI',rewe:'REWE',penny:'PENNY',netto:'NETTO',kaufland:'KAUFLAND'};const web=new Set();for(const line of lines){const m=line.match(/(?:www\s*\.\s*|https?:\/\/(?:www\.)?)(lidl|edeka|aldi(?:-nord|-sued)?|rewe|penny|netto(?:-online)?|kaufland)(?:-[a-z]+)?\s*\.\s*(?:de|com)\b/i);if(m)web.add(m[1].toLowerCase().split('-')[0]);}const header=new Set();for(const line of lines.slice(0,20)){if(/^(?:\s*EUR\s*$|\s*zu zahlen\b|\s*SUMME\b)|\d+[,.]\d{2}\s*[ABÀÁ48]?\s*$/i.test(line))break;if(/mwst|brutto|umsatz|netto\s*[=+]/i.test(line))continue;const clean=line.replace(/^[\s|*#\d]+/,'').trim();if(/^L[I1$4]DL\b/i.test(clean))header.add('lidl');else{const m=clean.match(/^(EDEKA|ALDI|REWE|PENNY|NETTO|KAUFLAND)\b/i);if(m)header.add(m[1].toLowerCase());}}let brand=web.size===1?[...web][0]:header.size===1?[...header][0]:null;if(!brand&&/\bLidl\s+Punkte\b/i.test(text))brand='lidl';if(!brand)return '';return brands[brand]+(/\bVelbert-West\b/i.test(text)&&brand==='lidl'?' Velbert-West':/\bVelbert\b/i.test(text)?' Velbert':/\bDüsseldorf\b/i.test(text)?' Düsseldorf':'');}
root.Receipt={sample,edeka,parse,detectStore};})(typeof window==='undefined'?globalThis:window);
