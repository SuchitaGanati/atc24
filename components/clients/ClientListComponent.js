import React from 'react'
import Marquee from "react-fast-marquee";
import Image from 'next/image'
const ClientListComponent = () => {
  return (
    <div className='position-realtive ' style={{display:"flex", gap:"10px", padding:"20px", flexWrap:"wrap", alignItems:'center', flexDirection:"column"}}>
      <h2 style={{width:""}}>Our Clients</h2>
      <div style={{display:"flex", gap:"10px", padding:"20px", flexWrap:"wrap"}}>
        <div>
          <h3>HOME APPLIANCES</h3>
          <ul>
            <li>IFB Industries Ltd 
            Washing Machines & AC</li>
            <li>WHIRLPOOL of India Ltd</li>
            <li>Ion Exchange India Ltd</li>
            <li>MICR Electronics Ltd
            ( ONIDA )</li>
          </ul>
        </div>
        <div style={{padding:"0px 0px 10px 20px"}}>
        <div>
          <h3>TELECOM SECTOR</h3>
          <ul>
            <li>Commscope India Pvt. Ltd</li>
          </ul>
        </div>
        
        <div>
          <h3>AUTOMOTIVE SECTOR</h3>
          <ul>
            <li>Hyundai Construction Equipment Pvt. Ltd;</li>
          </ul>
        </div>
      </div>
      </div>
                    {/* <Marquee speed={50}>
                        <Image  width={145} height={80} src='/images/clients/c1-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c2-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c3-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c4-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c5-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c6-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c7-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c7-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c8-min.png' alt=""/>
                        <Image  width={145} height={80} src='/images/clients/c9-min.png' alt=""/>
                    </Marquee> */}
    </div>
  )
}

export default ClientListComponent