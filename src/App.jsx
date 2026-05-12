import React,{useState} from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

export default function App(){

const [vehicles,setVehicles]=useState(40)
const [vehicleCost,setVehicleCost]=useState(3000)
const [fuelPrice,setFuelPrice]=useState(6.4)
const [consumption,setConsumption]=useState(5)
const [salary,setSalary]=useState(5000)
const [manualHours,setManualHours]=useState(3)
const [kmPerDay,setKmPerDay]=useState(200)
const [workingDays,setWorkingDays]=useState(22)

const vehicleCurrent = vehicles * vehicleCost
const vehicleOptimized = vehicleCurrent * 0.9

const fuelCurrent = ((kmPerDay / consumption) * fuelPrice) * workingDays * vehicles
const fuelOptimized = fuelCurrent * 0.88

const routingCurrent = ((salary / 220) * manualHours) * workingDays
const routingOptimized = routingCurrent * 0.25

const current = vehicleCurrent + fuelCurrent + routingCurrent
const optimized = vehicleOptimized + fuelOptimized + routingOptimized

const savings = current - optimized
const yearlySavings = savings * 12
const reduction = ((savings/current)*100).toFixed(1)
const payback = (1500/savings).toFixed(1)

const data=[
{name:'Atual',valor:current},
{name:'Levoutec',valor:optimized}
]

const money=(v)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v)

return(
<div className='container'>

<div className='card'>
<div className='title'>LEVOUTEC • ROI EXECUTIVO</div>
<p>Simulador comercial profissional.</p>
</div>

<div className='grid' style={{marginTop:20}}>

<div className='card'>

<h2>Dados Operacionais</h2>

<label>Quantidade veículos</label>
<input type='number' value={vehicles} onChange={(e)=>setVehicles(Number(e.target.value))}/>

<label>Custo por veículo</label>
<input type='number' value={vehicleCost} onChange={(e)=>setVehicleCost(Number(e.target.value))}/>

<label>Valor combustível</label>
<input type='number' value={fuelPrice} onChange={(e)=>setFuelPrice(Number(e.target.value))}/>

<label>Consumo médio km/l</label>
<input type='number' value={consumption} onChange={(e)=>setConsumption(Number(e.target.value))}/>

<label>Salário roteirizador</label>
<input type='number' value={salary} onChange={(e)=>setSalary(Number(e.target.value))}/>

<label>Horas roteirização manual</label>
<input type='number' value={manualHours} onChange={(e)=>setManualHours(Number(e.target.value))}/>

<label>KM por veículo/dia</label>
<input type='number' value={kmPerDay} onChange={(e)=>setKmPerDay(Number(e.target.value))}/>

<label>Dias úteis</label>
<input type='number' value={workingDays} onChange={(e)=>setWorkingDays(Number(e.target.value))}/>

</div>

<div style={{display:'grid',gap:20}}>

<div className='kpis'>

<div className='kpi'>
<p>Economia Mensal</p>
<h2>{money(savings)}</h2>
</div>

<div className='kpi'>
<p>Economia Anual</p>
<h2>{money(yearlySavings)}</h2>
</div>

<div className='kpi'>
<p>Redução</p>
<h2>{reduction}%</h2>
</div>

<div className='kpi'>
<p>Payback</p>
<h2>{payback}m</h2>
</div>

</div>

<div className='card'>

<h2>Comparativo Operacional</h2>

<div style={{width:'100%',height:350}}>
<ResponsiveContainer>
<BarChart data={data}>
<XAxis dataKey='name'/>
<YAxis/>
<Tooltip/>
<Bar dataKey='valor' fill='#00C853'/>
</BarChart>
</ResponsiveContainer>
</div>

</div>

<div className='card'>

<h2>Resumo Executivo</h2>

<div className='summary'>

<div>
<p><strong>Custo Atual:</strong> {money(current)}</p>
<p><strong>Custo Otimizado:</strong> {money(optimized)}</p>
<p><strong>Economia Mensal:</strong> {money(savings)}</p>
<p><strong>Economia Anual:</strong> {money(yearlySavings)}</p>
</div>

<div>
<p><strong>Combustível Atual:</strong> {money(fuelCurrent)}</p>
<p><strong>Combustível Otimizado:</strong> {money(fuelOptimized)}</p>
<p><strong>Redução:</strong> {reduction}%</p>
<p><strong>Payback:</strong> {payback} meses</p>
</div>

</div>

</div>

</div>

</div>

</div>
)
}
