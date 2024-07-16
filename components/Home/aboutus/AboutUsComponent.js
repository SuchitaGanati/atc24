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
         head1='Welcome to ATC Industries'
         para1='ATC Industries, a dynamic partnership established in 1996 by the esteemed late Mr. A. T. Shah, has steadily grown to provide unparalleled service to our customers. With a strategic multi-location presence, we are dedicated to delivering exceptional solutions that meet diverse needs across various sectors.'
          buttoncon='Request a Quote'
          head2='Our Services'
          list1='Award-winning design'
          list2='Super Fast Customer support'
          list3='Email Design'
          list4='Easy to Customize pages'
          list5='Starter Replacement'
          list6='Powerful Performance'
          head3='Vision'
          para3="At ATC Industries, our vision is centered on becoming our customer's first choice by providing:"
          para7="Innovative Solutions: We strive to deliver creative and effective solutions tailored to our customer's specific needs and challenges."
          para8="Benchmark Supplier: We aim to set the standard as a benchmark supplier in our industry, known for reliability, quality, and customer satisfaction."
          para9="Establishing Value Addition Processes: We are committed to establishing value-added processes that enhance efficiency and deliver tangible benefits to our customers."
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