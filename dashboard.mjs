import { parseCSV,validate,calculate,group,filterRows } from "./analysis.mjs";
const fields=[["country","Country"],["age_group","Age band"],["subscription_type","Plan"],["subscription_status","Status"],["primary_device","Device"]];
const selections={},number=new Intl.NumberFormat("en"),decimal=new Intl.NumberFormat("en",{maximumFractionDigits:2}),pct=new Intl.NumberFormat("en",{style:"percent",maximumFractionDigits:1});
const byId=id=>document.getElementById(id);
const format=(v,formatter)=>v===null?"—":formatter.format(v);
function barChart(id,items,total){
  const node=byId(id);node.replaceChildren();
  if(!items.length){node.textContent="No records in this segment.";return;}
  const max=Math.max(...items.map(x=>x.count));
  for(const {label,count} of items){
    const row=document.createElement("div");row.className="barrow";
    const name=document.createElement("span");name.className="barlabel";name.textContent=label;
    const track=document.createElement("div");track.className="track";track.setAttribute("aria-hidden","true");
    const bar=document.createElement("div");bar.className="fill";bar.style.width=(count/max*100)+"%";track.append(bar);
    const val=document.createElement("span");val.className="barvalue";val.textContent=number.format(count)+" ("+pct.format(count/total)+")";
    row.append(name,track,val);node.append(row);
  }
}
async function start(){
  const response=await fetch("./spotify_user_behaviour_realistic_5000_rows.csv");
  if(!response.ok)throw new Error("Dataset could not be loaded.");
  const rows=validate(parseCSV(await response.text()));
  function update(){
    const segment=filterRows(rows,selections),m=calculate(segment);
    byId("status").textContent=number.format(m.n)+" of "+number.format(rows.length)+" records included";
    byId("users").textContent=number.format(m.n);
    for(const [id,v,fmt] of [["hours",m.avgHours,decimal],["inactive",m.inactive,pct],["active",m.active,pct],["skips",m.avgSkips,decimal],["playlists",m.avgPlaylists,decimal]])byId(id).textContent=format(v,fmt);
    for(const [id,key,cap] of [["subscription","subscription_type",99],["device","primary_device",99],["genre","favorite_genre",8],["country","country",99]])barChart(id,group(segment,key).slice(0,cap),m.n);
  }
  for(const [key,label] of fields){
    const wrapper=document.createElement("label");wrapper.textContent=label;
    const select=document.createElement("select");select.id="filter-"+key;
    select.add(new Option("All",""));
    for(const value of [...new Set(rows.map(r=>r[key]))].sort())select.add(new Option(value,value));
    select.addEventListener("change",()=>{selections[key]=select.value;update();});
    wrapper.append(select);byId("filters").append(wrapper);
  }
  byId("reset").addEventListener("click",()=>{for(const [key] of fields){selections[key]="";byId("filter-"+key).value="";}update();});
  update();
}
start().catch(()=>{byId("status").textContent="Unable to load or validate the dataset. Try refreshing or download the source CSV.";});
