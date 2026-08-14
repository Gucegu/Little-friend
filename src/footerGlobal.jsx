import { useState, useEffect  } from 'react'

function FooterGlobal(){

const [btnAtivo, setBtnAtivo] = useState(false)

useEffect(() => {
  console.log('A variável mudou:', btnAtivo);
}, [btnAtivo]);

return(
    <div className="footerBTN bg-red-300">
        <button onClick={() => setBtnAtivo(true)}>
        <i className="bi bi-house-door-fill text-blue-700"></i>
        </button>

        <button>
        <i className="bi bi-map-fill text-white"></i>
        </button>

        <button>
        <i className="bi bi-people-fill text-white"></i>
        </button>

        <button>
        <i className="bi bi-bell-fill text-white"></i>
        </button>

        <button>
        <i className="bi bi-person-fill text-white"></i>
        </button>

    </div>

)

}

export default FooterGlobal