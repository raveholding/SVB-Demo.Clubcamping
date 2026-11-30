/* V27.46 · configuración de esta demo para vb_comercio.js (datos fiscales de EJEMPLO) */
window.VBCOM_CFG={key:'camping',demo:true,
 legal:{"razon": "Club de Camping Demo Asociación Civil", "cuit": "30-71844097-8", "iva": "IVA Exento", "dom": "Av. Ex Combatientes de Malvinas 3400, Salta", "wa": "+54 9 387 448-4132", "email": "vincularbusiness@gmail.com"},
 legalHere:()=>{try{return UI.route==='publico'?document.getElementById('view'):null;}catch(e){return null;}},legalIframes:false,
 cobros:{billetera:'Mercado Pago',source:()=>{try{return VBCOM_SCAN(S);}catch(e){return [];}},admin:()=>{try{return UI.route!=='publico';}catch(e){return true;}}}
};
