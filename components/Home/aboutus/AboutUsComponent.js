import React from 'react'
import AboutUsHeaderComponent from './AboutUsHeaderComponent'
import AboutTabComponent from './AboutTabComponent';
import styles from './about.module.css'

const AboutUsComponent = () => {
  return (
      <div className={`container ${styles.tab_cl}`}>
          <AboutTabComponent
         title1='Who we are'
         title2='Our vision'
         title3='Our mission'
         title4='Our History'
         head1='We provide engineering services'
         para1 ='Apurva Engineering offers comprehensive solutions for marine and industrial engine repairs, marine steering systems, hydraulic systems, marine transmissions, windlass servicing, valves, pumps, pipeline fabrication, and manufacturing of equipment spares including hydraulic jacks, power packs, cylinders, control valves, and more. Trusted brands like ZF, Kirloskar, FADA, and Advance. Contact us for reliable and efficient services.'
          buttoncon='Request a Quote'
          head2='Our Services'
          list1='Award-winning design'
          list2='Super Fast Customer support'
          list3='Email Design'
          list4='Easy to Customize pages'
          list5='Starter Replacement'
          list6='Powerful Performance'
          head3='Vision'
          para3='At Apurva Engineering, our vision is to be recognized as a global leader in providing innovative and sustainable solutions for the marine/offshore and industrial sectors. We aspire to set new standards of excellence in technical services and spare parts supply, driven by our commitment to quality, reliability, and customer satisfaction.'
          para2='At Apurva Engineering, we take pride in being a leading provider of premium technical services and spare parts for the marine/offshore and industrial sectors'
          head4='+91 7841069245'
          head5='Our vision list'
          head6='Since 2017'
          para4='Based in the vibrant coastal region of Goa, India, we have established ourselves as a trusted partner renowned for our reliability, expertise, and commitment to excellence.'
          para5='Apurva Engineering registered as MSME dated 04th October 2017 and moving on fast-track at its milestones.'
          head7='Our Achievements'
          para6='Our mission is to empower our clients with superior technical expertise and unparalleled service, enabling them to enhance the efficiency, safety, and performance of their operations. We are dedicated to delivering innovative solutions tailored to meet the unique needs of each client, while upholding the highest standards of professionalism, integrity, and environmental responsibility. Through continuous improvement and investment in our people, processes, and technology, we strive to exceed expectations and create long-term value for our stakeholders.'
          />
           </div>
  )
}

export default AboutUsComponent