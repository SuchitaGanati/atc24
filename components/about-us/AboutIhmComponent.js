import React from 'react';
import styles from './abt.module.css'

const AboutIhmComponent = () => {
  return (
    <div className={`bg-light-white ${styles.abt_cl}  `} >
      <div className="container ">
      <div className='head-block '>
              <h4 className="w-title">Welcome to Apurva Engineering</h4>
              {/* <p className='w-title1'>A legacy of Excellence”</p> */}
            </div>
        <div className={`row pt-3`}>
          <div className='col-md-6 '>
          <h5>Apurva Engineering offers comprehensive solutions for marine and industrial engine repairs, marine steering systems, hydraulic systems, marine transmissions, windlass servicing, valves, pumps, pipeline fabrication, and manufacturing of equipment spares including hydraulic jacks, power packs, cylinders, control valves, and more. Trusted brands like ZF, Kirloskar, FADA, and Advance. Contact us for reliable and efficient services.
          </h5></div>
          <div className="col-md-6">
            <p>At Apurva Engineering, we take pride in being a leading provider of premium technical services and spare parts for the marine/offshore and industrial sectors. Based in the vibrant coastal region of Goa, India, we have established ourselves as a trusted partner renowned for our reliability, expertise, and commitment to excellence. 
</p>
              <p>Apurva Engineering registered as MSME dated 04th October 2017 and moving on fast-track at its milestones.</p>
              </div>
        </div>
      </div>
    </div>
  )
}

export default AboutIhmComponent