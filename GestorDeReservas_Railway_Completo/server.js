
const express=require('express');
const sqlite3=require('sqlite3').verbose();
const path=require('path');
const app=express();
app.use(express.json({limit:'10mb'}));
app.use(express.static(path.join(__dirname,'public')));

const db=new sqlite3.Database('reservas.db');
db.run(`CREATE TABLE IF NOT EXISTS app_data(
id INTEGER PRIMARY KEY CHECK(id=1),
data TEXT NOT NULL,
updated_at DATETIME DEFAULT CURRENT_TIMESTAMP)`);

app.get('/api/data',(req,res)=>{
 db.get('SELECT data FROM app_data WHERE id=1',(e,row)=>{
  if(e) return res.status(500).json({error:e.message});
  res.json(row?JSON.parse(row.data):{rooms:[],bookings:{},nextId:100});
 });
});

app.post('/api/data',(req,res)=>{
 const data=JSON.stringify(req.body);
 db.run('INSERT OR REPLACE INTO app_data(id,data,updated_at) VALUES(1,?,CURRENT_TIMESTAMP)',[data],err=>{
  if(err) return res.status(500).json({error:err.message});
  res.json({ok:true});
 });
});

app.listen(process.env.PORT||3000);
