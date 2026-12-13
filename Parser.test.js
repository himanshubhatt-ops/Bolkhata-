// Run: node tests/parser.test.js
const fs=require("fs"),path=require("path"),assert=require("assert");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const code=html.slice(html.indexOf("// ---------- Parser"),html.indexOf("// ---------- App"));
const parse=new Function(code+";return parse")();
const cases=[
 ["Ramesh 200 credit","Ramesh",200,"udhaar"],
 ["Sita paid 500","Sita",500,"jama"],
 ["Received 300 from Sharma","Sharma",300,"jama"],
 ["Give Mohan two hundred and fifty on credit","Mohan",250,"udhaar"],
 ["Raju took fifty rupees on credit","Raju",50,"udhaar"],
 ["Ramesh ko 200 udhaar","Ramesh",200,"udhaar"],
 ["Sita ne 500 jama kiye","Sita",500,"jama"],
 ["Mohan ko do sau udhaar","Mohan",200,"udhaar"],
 ["Ramesh ne 1,000 rupaye diye","Ramesh",1000,"jama"],
 ["Raju ko do hazaar paanch sau ka udhaar","Raju",2500,"udhaar"],
 ["Sharma ji se 300 mila","Sharma Ji",300,"jama"],
 ["रमेश को 200 उधार","रमेश",200,"udhaar"],
 ["सीता ने पांच सौ जमा किए","सीता",500,"jama"],
 ["मोहन को २०० रुपये उधार","मोहन",200,"udhaar"],
];
for(const [s,name,amount,type] of cases) assert.deepStrictEqual(parse(s),{name,amount,type},s);
console.log(cases.length+" tests passed");
