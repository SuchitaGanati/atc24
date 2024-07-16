import React from 'react'
import { Drawer,Button } from 'antd';
import { MenuUnfoldOutlined } from '@ant-design/icons';
const DrawerComponent = ({open, onHide,setOpen}) => {
     
  return (
    <>
    
    <Drawer  placement="right" onClose={()=>setOpen(false)} open={open}>
      <div className='drawer-logo text-center' >
        <a>
          <img className="footer-logo" src="/images/logo/aplogo.png" alt="logo"/>
         
          </a>
      </div>
       <p className='pt-4'>At Apurva Engineering, we take pride in being a leading provider of premium technical services and spare parts for the marine/offshore and industrial sectors. Based in the vibrant coastal region of Goa, India, we have established ourselves as a trusted partner renowned for our reliability, expertise, and commitment to excellence. Apurva Engineering registered as MSME dated 04th October 2017 and moving on fast-track at its milestones.

 </p>
        <Button style={{backgroundColor:'transparent'}} className='bg-moving' size="large" >REQEST A QUOTE</Button>
                      <div className='bg-moving'>
                      <div className='head-block mt-5'>
                            <p className="w-title1">Call Us Today</p>
                        
                        </div>

                        <div className="widget  widget_getintuch ">
                                  
                        <ul ><li><i class="fa fa-mobile arrow-animation">
                        </i><strong>Phone</strong> 
                        +91 7841069245 </li>
                        
                        
                        {/* <li><i class="ti-email"></i><strong>email</strong>info@example.com</li> */}
                        </ul>
                                </div>
                        
                      </div>
                        

                        <div className='head-block mt-5'>
                            {/*<h4 className="w-title">CALL US TODAY</h4>*/}
                            <p className='w-title1'>Our Office</p>
                        </div>
                        <div className="widget  widget_getintuch ">
                                  
                        <ul ><li><i class="ti-location-pin">
                        </i><strong>Address</strong> 
                        G75, Sayee Raya Complex, Near Raia Church, 403720 </li>
                        <li><i class="ti-mobile"></i><strong>phone</strong>040-66 383 718 (24/7 Support Line)
                        </li>
                        {/* <li><i class="ti-email"></i><strong>email</strong>info@example.com</li> */}
                        </ul>
                                </div>
      </Drawer>
    </>
      
  )
}

export default DrawerComponent