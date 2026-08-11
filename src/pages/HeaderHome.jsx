import notificacaoIcon from '../assets/notificacao.png'
import { useState } from 'react'


function HeaderHome() {
    const nameUser = "Gustavo"
    return(
            <div className="headerall bg-white flex items-center justify-between px-5">
                    <div className='textoHeader'>
                <h1 className="text-black text-2xl">Olá, {nameUser}! 👋</h1>       

                <span> Acompanhe a chegada da perua! </span>
                </div>
               
         <img src={notificacaoIcon} alt="notificacao" className='pr-5 shrink-0' width={"24"}/>
            </div>
    )
}
    export default HeaderHome