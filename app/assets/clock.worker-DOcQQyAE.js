let e;postMessage("ready");self.onmessage=s=>{s.data==="start"?e??(e=setInterval(()=>postMessage("tick"),25)):(clearInterval(e),e=void 0)};
