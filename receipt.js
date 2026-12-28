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
zu zahlen 79,01`;function parse(text){let items=[],total=null;for(let line of text.split(/\n/)){line=line.trim();let m=line.match(/^(.+?)\s+(-?\d+[,.]\d{2})(?:\s+[AB])?$/);if(!m)continue;let name=m[1].trim(),value=Math.round(Number(m[2].replace(',','.'))*100);if(/^(zu zahlen|total|summe|amount due)$/i.test(name)){total=value;break}if(/EUR\/kg|^\d|^EUR|^MWST/i.test(name))continue;let q=name.match(/\s+(\d+[,.]\d{2})\s*x\s*(\d+)$/i),qty=q?Number(q[2]):1;if(q)name=name.slice(0,q.index);if(/^preisvorteil/i.test(name)&&items.length){items[items.length-1].discount=(items[items.length-1].discount||0)+value;continue}if(value>=0&&qty>0)items.push({name,qty,price:q?Math.round(Number(q[1].replace(',','.'))*100):value,lineTotal:value,deposit:/^pfand/i.test(name)});}let sum=items.reduce((a,i)=>a+i.lineTotal+(i.discount||0),0);return {items,total,sum,valid:total!==null&&total===sum&&items.length>0};}root.Receipt={sample,parse};})(typeof window==='undefined'?globalThis:window);
