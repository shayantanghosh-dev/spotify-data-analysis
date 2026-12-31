export function parseCSV(source) {
  const rows=[];let row=[],field="",quoted=false;
  for(let i=0;i<source.length;i++){
    const ch=source[i];
    if(quoted){if(ch==='"'){if(source[i+1]==='"'){field+='"';i++;}else quoted=false;}else field+=ch;continue;}
    if(ch==='"'&&field===""){quoted=true;continue;}
    if(ch===","){row.push(field);field="";continue;}
    if(ch==="\n"||ch==="\r"){if(ch==="\r"&&source[i+1]==="\n")i++;row.push(field);if(row.some(Boolean))rows.push(row);row=[];field="";continue;}
    field+=ch;
  }
  if(quoted)throw new Error("Unclosed CSV quote");
  if(field||row.length){row.push(field);rows.push(row);}
  if(rows.length<2)throw new Error("CSV has no records");
  const header=rows.shift();if(new Set(header).size!==header.length)throw new Error("Duplicate headers");
  return rows.map((r,i)=>{if(r.length!==header.length)throw new Error("Column count mismatch at row "+(i+2));return Object.fromEntries(header.map((h,j)=>[h,r[j]]));});
}

export function validate(rows){
  const ids=new Set();
  const required=["user_id","country","age_group","subscription_type","subscription_status","primary_device","favorite_genre","inactive_3_months_flag","avg_listening_hours_per_week","playlists_created","avg_skips_per_day"];
  for(const r of rows){
    if(required.some(k=>typeof r[k]!=="string"||!r[k].trim()))throw new Error("Missing required field");
    if(ids.has(r.user_id))throw new Error("Duplicate user ID");ids.add(r.user_id);
    if(!["0","1"].includes(r.inactive_3_months_flag))throw new Error("Invalid inactivity flag");
    for(const k of ["avg_listening_hours_per_week","playlists_created","avg_skips_per_day"])if(!Number.isFinite(Number(r[k]))||Number(r[k])<0)throw new Error("Invalid numeric field "+k);
  }
  return rows;
}

export function calculate(rows){
 const n=rows.length, avg=k=>n?rows.reduce((sum,r)=>sum+Number(r[k]),0)/n:null;
 const count=(k,v)=>rows.filter(r=>r[k]===v).length;
 return {n,avgHours:avg("avg_listening_hours_per_week"),avgSkips:avg("avg_skips_per_day"),avgPlaylists:avg("playlists_created"),inactive:n?count("inactive_3_months_flag","1")/n:null,active:n?count("subscription_status","Active")/n:null};
}

export function group(rows,key){const counts=new Map();for(const row of rows)counts.set(row[key],(counts.get(row[key])||0)+1);return [...counts].map(([label,count])=>({label,count})).sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label));}

export function filterRows(rows,filters){return rows.filter(row=>Object.entries(filters).every(([key,value])=>!value||row[key]===value));}
