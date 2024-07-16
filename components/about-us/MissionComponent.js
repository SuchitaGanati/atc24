import React from 'react';
import styles from './abt.module.css'
import { Button } from 'antd';

const MissionComponent = () => {
  return (
    <div className={` ${styles.newl} bg-light-white lead `} >
      <div className="container ">
      <div className='head-block'>
              <h4 className="w-title">Our mission</h4>
              {/* <p className='w-title1'>A legacy of Excellence”</p> */}
            </div>
          <h3 className={`pt-3 ${styles.fon}`}>Our mission is to empower our clients with superior technical expertise and unparalleled service, enabling them to enhance the efficiency, safety, and performance of their operations. We are dedicated to delivering innovative solutions tailored to meet the unique needs of each client, while upholding the highest standards of professionalism, integrity, and environmental responsibility. Through continuous improvement and investment in our people, processes, and technology, we strive to exceed expectations and create long-term value for our stakeholders.

          </h3>
          {/* <Button>Our Values</Button> */}
        </div>
      </div>
  )
}

export default MissionComponent
