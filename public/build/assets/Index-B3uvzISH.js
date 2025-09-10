import{r as x,j as e,$ as H,m as I}from"./app-AHnpfGPc.js";import{r as A,A as J,d as u,a as K}from"./AuthenticatedLayout-BTzKAOnN.js";import{c as p}from"./clsx-B-dksMZM.js";import{B,b as R,l as S}from"./index-DcMmvogk.js";import{d as q,e as F}from"./index-B7WWpRlR.js";import{a as E}from"./index-Cc1rmWXv.js";import{A as O,m as N}from"./proxy-B_O6lSeI.js";import"./react-CoAD6xFQ.js";import"./iconBase-Be7xjrP4.js";var j={exports:{}},W=j.exports,z;function U(){return z||(z=1,function(h,v){(function(f,d){h.exports=d(A())})(W,function(f){function d(r){return r&&typeof r=="object"&&"default"in r?r:{default:r}}var g=d(f),l={name:"id",weekdays:"Minggu_Senin_Selasa_Rabu_Kamis_Jumat_Sabtu".split("_"),months:"Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_November_Desember".split("_"),weekdaysShort:"Min_Sen_Sel_Rab_Kam_Jum_Sab".split("_"),monthsShort:"Jan_Feb_Mar_Apr_Mei_Jun_Jul_Agt_Sep_Okt_Nov_Des".split("_"),weekdaysMin:"Mg_Sn_Sl_Rb_Km_Jm_Sb".split("_"),weekStart:1,formats:{LT:"HH.mm",LTS:"HH.mm.ss",L:"DD/MM/YYYY",LL:"D MMMM YYYY",LLL:"D MMMM YYYY [pukul] HH.mm",LLLL:"dddd, D MMMM YYYY [pukul] HH.mm"},relativeTime:{future:"dalam %s",past:"%s yang lalu",s:"beberapa detik",m:"semenit",mm:"%d menit",h:"sejam",hh:"%d jam",d:"sehari",dd:"%d hari",M:"sebulan",MM:"%d bulan",y:"setahun",yy:"%d tahun"},ordinal:function(r){return r+"."}};return g.default.locale(l,null,!0),l})}(j)),j.exports}U();u.extend(K);u.locale("id");const ne=({auth:h,payments:v,today_date:f})=>{const[d,g]=x.useState(""),[l,r]=x.useState(10),[b,k]=x.useState(1),i=t=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",minimumFractionDigits:0}).format(t),y=x.useMemo(()=>v.filter(t=>[t.transaction.nama_pelanggan,t.transaction.kode_transaksi].join(" ").toLowerCase().includes(d.toLowerCase())),[d,v]),w=x.useMemo(()=>{const t=(b-1)*l;return y.slice(t,t+l)},[y,b,l]),C=Math.ceil(y.length/l),D=(t,n)=>{t.preventDefault(),I.post(route("dashboard.transactions.update.process",n),{},{preserveScroll:!0})},[P,_]=x.useState(!1),[a,M]=x.useState(null),Y=t=>{M(t),_(!0)},$=()=>{_(!1),M(null)},L=t=>{const n=t.transaction.items.map(s=>`
        <div style="display: flex; justify-content: space-between; align-items:center; font-size: 12px; margin-bottom: 7px;">
          <div>
            <div style="text-transform: capitalize;">
                <span class="bold">
                    ${s.name} <span style="text-transform: lowercase;">x</span> ${s.quantity}
                </span>
                <span class="block">
    ${s.note&&s.extra?`${s.note}, ${s.extra}`:s.note?s.note:s.extra?s.extra:""}
</span>

            </div>
          </div>
          <div style="text-align: right; white-space: nowrap;">
            
            <span>${i(s.total_price)}</span>
          </div>
        </div>
      `).join(""),c=`
    <html>
      <head>
        <style>
          body { font-family: Inter; padding-top: 30px; padding-bottom: 30px; padding-left: 3px; padding-right: 3px; font-size: 12px; width: 220px; }
          .text-center { text-align: center; }
          .bold { font-weight: bold; }
          .divider { border-top: 1px dashed #000; margin: 4px 0; }
          .block {display: block;}
          .capitalize {text-transform: capitalize;}
        </style>
      </head>
      <body>
        <div class="text-center bold" style="font-size: 24px;">Cinnamon</div>
        
        <div class="text-center" style="font-size: 12px; margin-bottom: 20px;">Coffee & Eatery</div>
        <div class="text-center bold" style="font-size: 14px; margin-bottom: 10px;">${t.transaction.jenis_pesanan=="dinein"?"Dine in":"Take away"} / Table ${t.transaction.nomor_meja}</div>
        <div class="divider"></div>
        <div style="display: flex; justify-content: space-between; align-items:center; font-size: 12px; margin-top: 5px; margin-bottom: 10px;">
            <div>
                <span>Tanggal</span>
                <span class="bold block">${u(t.created_at).format("DD MMM YYYY")}</span>
            </div>
            <div style="text-align: right;">
                <span>Kasir</span>
                <span class="bold block capitalize">${h.user.name}</span>
            </div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items:start; font-size: 12px; margin-bottom: 10px;">
            <div style="white-space: nowrap;">
                <span>ID Trx</span>
                <span class="bold block">${t.transaction.kode_transaksi}</span>
            </div>
            <div style="text-align: right;">
                <span>Customer</span>
                <span class="bold block capitalize">${t.transaction.nama_pelanggan}</span>
            </div>
        </div>
        
        <div class="divider"></div>
        ${n}
        <div class="divider"></div>
        <div style="display: flex; justify-content: space-between;">
          <span>Subtotal</span>
          <span>${i(t.transaction.subtotal)}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Biaya Layanan</span>
          <span>${i(t.transaction.fee)}</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>Pajak (${Number(t.transaction.persentase_pajak)}%)</span>
          <span>${i(t.transaction.tax)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-top:5px;" class="bold">
          <span>Total</span>
          <span>${i(t.transaction.total_pembayaran)}</span>
        </div>
        <div class="divider"></div>

        <div class="text-center" style="margin-top: 8px;">Terima kasih!</div>
      </body>
    </html>
  `,o=window.open("","printStruk");o.document.open(),o.document.write(c),o.document.close(),o.onload=()=>{o.focus(),o.print()}},T=t=>{const n=u(t.created_at).format("DD/MM/YY - HH:mm"),c=t.transaction.items.filter(m=>m.type==="food").map(m=>`
        <div style="font-size: 16px; margin-bottom: 7px;">
          <div style="text-transform: capitalize;">
                <span class="bold">
                   ${m.quantity} <span style="text-transform: lowercase;">x</span> ${m.name}
                </span>
                <span class="block" style="font-style: italic;">
                    ${m.extra?`*** ${m.extra}`:""}
                </span>
            </div>
        </div>
      `).join(""),o=`
    <html>
      <head>
        <style>
          body { font-family: Inter; padding-top: 30px; padding-bottom: 30px; padding-left: 3px; padding-right: 3px; font-size: 12px; width: 220px; }
          .text-center { text-align: center; }
          .bold { font-weight: bold; }
          .divider { border-top: 1px dashed #000; margin: 4px 0; }
          .block { display: block; }
          .capitalize { text-transform: capitalize; }
        </style>
      </head>
      <body>
        <div class="text-center bold" style="font-size: 20px;">#${t.transaction.kode_transaksi}</div>
        <div class="text-center bold" style="font-size: 20px; margin-top:10px; margin-bottom: 10px;">Table ${t.transaction.nomor_meja}</div>
        
        <div style="display: flex; justify-content: space-between;">
            <div style="white-space: nowrap;">
                <span class="block">${n}</span>
                <span class="block">Kitchen</span>
            </div>
            <div style="text-align: right;">
                <span>Customer</span>
                <span class="bold block capitalize">${t.transaction.nama_pelanggan}</span>
            </div>
        </div>

        <div class="divider"></div>

        <div class="text-center bold" style="font-size: 18px;">
            ${t.transaction.jenis_pesanan==="dinein"?"Dine in":"Take away"}
        </div>
        
        <div class="divider"></div>
        ${c}
        <div class="divider"></div>
        
      </body>
    </html>
  `,s=window.open("","printStruk");s.document.open(),s.document.write(o),s.document.close(),s.onload=()=>{s.focus(),s.print()}};return e.jsxs(J,{user:h.user,children:[e.jsx(H,{title:"Transactions"}),e.jsx("div",{className:"w-full pb-32",children:e.jsxs("div",{className:"w-full h-full rounded-xl mt-5 overflow-hidden bg-white shadow-xl",children:[e.jsx("div",{className:"md:flex items-center justify-between p-5",children:e.jsxs("h1",{className:"text-xl font-bold text-black",children:["Transaksi Pembelian",e.jsx("span",{className:"block text-xs font-normal text-black",children:f})]})}),e.jsx("hr",{}),e.jsxs("div",{className:"w-full h-full",children:[e.jsxs("div",{className:"flex md:flex-row flex-col md:items-center md:justify-between p-5 ",children:[e.jsxs("div",{className:"flex items-center gap-3 md:mb-0 mb-2",children:[e.jsx("span",{className:"text-xs md:text-sm font-normal text-black",children:"Show"}),e.jsxs("select",{value:l,onChange:t=>{r(parseInt(t.target.value)),k(1)},className:"rounded-md text-xs md:text-sm font-bold text-black",children:[e.jsx("option",{value:"10",children:"10"}),e.jsx("option",{value:"50",children:"50"}),e.jsx("option",{value:"100",children:"100"})]}),e.jsx("span",{className:"text-xs md:text-sm font-normal text-black",children:"Entries"})]}),e.jsx("div",{className:"flex md:flex-row flex-col md:items-center gap-3",children:e.jsxs("form",{className:"flex items-center gap-2",children:[e.jsx("label",{htmlFor:"search",children:e.jsx(B,{width:8,height:8})}),e.jsx("input",{type:"text",id:"search",value:d,onChange:t=>g(t.target.value),className:"py-1.5 bg-transparent border px-3 rounded-xl text-sm w-full font-normal text-black outline-none",placeholder:"Search..",autoComplete:"off"})]})})]}),e.jsx("div",{className:"w-full overflow-x-auto px-5",children:e.jsxs("table",{className:"w-full overflow-x-auto",children:[e.jsxs("tr",{className:"",children:[e.jsx("th",{className:" text-nowrap py-3 text-start px-3 text-sm font-medium text-black",children:"#"}),e.jsx("th",{className:" text-nowrap py-3 text-start px-3 text-sm font-medium text-black",children:"Customer"}),e.jsx("th",{className:" text-nowrap py-3 text-start px-3 text-sm font-medium text-black",children:"Status"}),e.jsx("th",{className:" text-nowrap py-3 text-start px-3 text-sm font-medium text-black",children:"Aksi"}),e.jsx("th",{className:" text-nowrap py-3 text-start px-3 text-sm font-medium text-black",children:"Lainnya"})]}),w==null?void 0:w.map((t,n)=>e.jsxs("tr",{className:"border-b",children:[e.jsx("td",{className:" capitalize py-3 text-start px-3 text-sm font-normal text-black",children:(b-1)*l+n+1}),e.jsxs("td",{className:" text-nowrap capitalize py-3 text-start px-3 text-sm font-bold text-black",children:[t.transaction.nama_pelanggan,e.jsx("span",{className:"block font-regular",children:u(t.created_at).fromNow()})]}),e.jsx("td",{className:"py-3 text-start px-3 text-xs font-bold text-nowrap capitalize",children:e.jsxs("span",{className:p("flex items-center gap-1"),children:[t.payment_status=="paid"?e.jsx("span",{className:"w-4 h-4 rounded-full bg-blue-700 flex items-center justify-center",children:e.jsx(E,{className:"text-white"})}):e.jsx("span",{className:"w-4 h-4 rounded-full bg-green-700 flex items-center justify-center",children:e.jsx(R,{className:"text-white"})}),t.payment_status]})}),e.jsx("td",{className:"text-start px-3 text-sm font-normal text-black",children:e.jsx("div",{className:"relative flex flex-nowrap items-center shrink-0 gap-2 py-2",children:e.jsx("button",{onClick:c=>D(c,t.id,t.payment_status),disabled:t.payment_status!="paid",className:p("bg-indigo-700 text-white px-3 py-2 rounded-xl flex flex-nowrap items-center gap-1",t.payment_status!="paid"?"!bg-neutral-100":"hover:bg-indigo-50 hover:text-indigo-700 transition"),children:e.jsx("span",{className:"text-xs text-nowrap font-medium",children:"Proses Pesanan"})})})}),e.jsx("td",{className:"text-start px-3 text-sm font-normal text-black",children:e.jsxs("div",{className:"relative flex flex-nowrap items-center shrink-0 gap-2 py-2",children:[e.jsxs("button",{onClick:()=>Y(t),className:"text-xs font-bold text-white bg-redbrown px-5 py-2 rounded-xl flex shrink-0 items-center gap-1",children:[e.jsx(q,{width:8,height:8})," ",e.jsx("span",{className:"text-xs font-medium",children:"Lihat"})]}),e.jsxs("button",{onClick:()=>L(t),className:"text-xs font-medium text-red-500 border border-red-500 rounded-xl px-5 py-2 md:order-1 order-2 hover:bg-red-500 hover:text-white transition shrink-0 flex items-center gap-1",children:[e.jsx(S,{width:8,height:8})," ",e.jsx("span",{className:"text-xs font-medium",children:"Cetak Struk Kasir"})]}),t.transaction.items.some(c=>c.type==="food")&&e.jsxs("button",{onClick:()=>T(t),className:"text-xs font-medium text-indigo-500 border border-indigo-500 rounded-xl px-5 py-2 md:order-1 order-2 hover:bg-indigo-500 hover:text-white transition shrink-0 flex items-center gap-1",children:[e.jsx(S,{width:8,height:8}),e.jsx("span",{className:"text-xs font-medium",children:"Cetak Dapur"})]})]})})]},n))]})}),e.jsx("div",{className:"flex justify-end items-center gap-2 px-4 py-2 border-t",children:Array.from({length:C},(t,n)=>n+1).map(t=>e.jsx("button",{onClick:()=>k(t),className:p("px-4 py-2 border rounded text-sm font-medium",b===t?"bg-blue-100 border border-transparent text-blue-700":"bg-white border border-transparent text-black hover:bg-blue-100 hover:text-blue-700 transition"),children:t},t))})]})]})}),e.jsx(O,{children:P&&a&&e.jsxs(N.div,{className:"fixed inset-0 px-3 md:px-0 pb-32 md:pb-0 z-50 overflow-y-auto md:overflow-hidden  grid grid-cols-1 md:flex md:flex-row flex-col items-start pt-10 gap-2 justify-center bg-black/40 md:pr-10",initial:{opacity:0},animate:{opacity:1},onClick:$,exit:{opacity:0},children:[e.jsxs(N.div,{className:"bg-white rounded-2xl shadow-xl p-6 relative md:overflow-y-auto md:max-h-[90vh]",initial:{scale:.9,opacity:0},onClick:t=>t.stopPropagation(),animate:{scale:1,opacity:1},exit:{scale:.9,opacity:0},transition:{duration:.2},children:[e.jsx("h2",{className:"text-sm font-bold mb-4",children:"Detail Transaksi"}),e.jsxs("div",{className:"text-sm mb-6",children:[e.jsxs("div",{className:"flex items-center justify-between mb-2 md:gap-10",children:[e.jsx("span",{className:"font-medium",children:"Customer"}),e.jsx("span",{className:"",children:a.transaction.nama_pelanggan})]}),e.jsxs("div",{className:"flex items-center justify-between mb-2 md:gap-10",children:[e.jsx("span",{className:"font-medium",children:"Nomor Meja"}),e.jsx("span",{className:"",children:a.transaction.nomor_meja})]}),e.jsxs("div",{className:"flex items-center justify-between mb-2 md:gap-10",children:[e.jsx("span",{className:"font-medium",children:"Kode Transaksi"}),e.jsx("span",{className:"uppercase",children:a.transaction.kode_transaksi})]}),e.jsxs("div",{className:"flex items-center justify-between mb-2 md:gap-10",children:[e.jsx("span",{className:"font-medium",children:"Metode Pembayaran"}),e.jsx("span",{className:"capitalize",children:a.payment_method})]}),e.jsxs("div",{className:"flex items-center justify-between mb-2 md:gap-10",children:[e.jsx("span",{className:"font-medium",children:"Jenis Pesanan"}),e.jsx("span",{className:"",children:a.transaction.jenis_pesanan=="dinein"?"Dine in":"Take away"})]}),e.jsxs("div",{className:"flex items-center justify-between mb-2 md:gap-10",children:[e.jsx("span",{className:"font-medium",children:"Status"}),e.jsx("span",{className:p("capitalize px-2 py-1 rounded-md text-sm font-medium",a.payment_status=="paid"?"bg-blue-50 text-blue-700":"bg-green-50 text-green-700"),children:a.payment_status})]})]})]}),e.jsxs(N.div,{className:"bg-white rounded-2xl shadow-xl py-6 pl-6 pr-6 relative md:overflow-y-auto md:max-h-[90vh]",initial:{scale:.9,opacity:0},onClick:t=>t.stopPropagation(),animate:{scale:1,opacity:1},exit:{scale:.9,opacity:0},transition:{duration:.2},children:[e.jsx("button",{className:"absolute top-4 right-4 text-gray-500 hover:text-red-500",onClick:$,children:e.jsx(F,{className:"w-5 h-5"})}),e.jsx("h3",{className:"text-sm font-semibold mb-5",children:"Item Pembelian"}),e.jsxs("div",{className:"w-full md:h-[60vh] pb-10 overflow-y-auto pr-1 space-y-2",children:[a.transaction.items.map((t,n)=>e.jsxs("div",{className:"border-b",children:[e.jsxs("div",{className:"flex items-start justify-between gap-5",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[t.image&&e.jsx("div",{className:"w-10 h-10 rounded flex items-center justify-center overflow-hidden",children:e.jsx("img",{src:`/storage/${t.image}`,className:"w-full h-full object-cover"})}),e.jsx("div",{children:e.jsxs("h1",{className:"text-sm font-bold text-black text-wrap",children:[t.name,e.jsxs("span",{className:"block text-xs font-regular",children:[t.quantity," ","x"," ",e.jsx("span",{className:p(t.discount>0&&"line-through"),children:i(t.price)})," ",e.jsx("span",{children:t.discount>0&&`- ${t.discount}%`})]}),t.discount>0&&e.jsx("span",{className:"block text-xs font-medium",children:i(t.price-t.price*t.discount/100)})]})})]}),e.jsx("div",{className:"text-nowrap",children:e.jsx("h2",{className:"text-sm font-bold text-black",children:i(t.total_price)})})]}),e.jsxs("div",{className:"flex items-center justify-end gap-1 mb-1 mt-1 overflow-x-auto w-full flex-nowrap",children:[t.extra&&e.jsx("span",{className:"capitalize px-2 py-1 text-xs text-white rounded-xl bg-redbrown",children:t.extra}),t.note&&e.jsx("span",{className:"capitalize px-2 py-1 text-xs text-white rounded-xl bg-indigo-700",children:t.note})]})]},n)),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"text-sm font-regular text-black",children:"Biaya Layanan"}),e.jsx("span",{className:"text-sm font-regular text-black",children:i(a.transaction.fee)})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-sm font-regular text-black",children:["Pajak (",Number(a.transaction.persentase_pajak),"%)"]}),e.jsx("span",{className:"text-sm font-regular text-black",children:i(a.transaction.tax)})]})]}),e.jsx("hr",{className:"mt-2"}),e.jsxs("div",{className:"flex text-sm items-center justify-between mb-2 mt-2",children:[e.jsx("span",{className:"font-medium",children:"Total"}),e.jsx("span",{className:"text-black font-bold",children:i(a.transaction.total_pembayaran)})]})]})]})})]})};export{ne as default};
