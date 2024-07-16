import React from 'react';
import styles from './abt.module.css'
import { Button } from 'antd';

const AboutLeadershipComponent = () => {
  return (
    <div className={` ${styles.lead} bg-light-white lead `} >
      <div className={styles.new_C}>
      <div className="container ">
      <div className='head-block pt-6'>
              <h4 className="w-title">Our vision</h4>
              {/* <p className='w-title1'>A legacy of Excellence”</p> */}
            </div>
          <h3 className={`pt-3 ${styles.fon}`}>At Apurva Engineering, our vision is to be recognized as a global leader in providing innovative and sustainable solutions for the marine/offshore and industrial sectors. We aspire to set new standards of excellence in technical services and spare parts supply, driven by our commitment to quality, reliability, and customer satisfaction.


          </h3>
          {/* <Button>Meet Our team</Button> */}
        </div>
        </div>
      </div>
  )
}

export default AboutLeadershipComponent
