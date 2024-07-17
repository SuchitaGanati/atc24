import React from 'react';
import { Card, Tabs } from 'antd';
const {Meta} = Card
const { TabPane } = Tabs;
import {products} from './products'

function SparesComponent() { 
  console.log("here",products)
  return (
    <>
    <div className='spare-pro'>
    <div className=''>
        <Tabs defaultActiveKey='0' tabPosition='left'>
          <TabPane tab={'HOME APPLIANCES'} key={0}>
            
      <div className='row'>
            {products.home.map((v,index)=>
              <div className='col-md-4' key={index}>
                <Card cover={<img alt="example" src={v.thumImg} />}>
                                                    <Meta title={v.title}  />
                </Card>
                
                </div>
            )}
                </div>
          
          </TabPane>
          <TabPane tab={'TELECOM SECTOR'} key={1}>

          <div className='row'>
            
          {products.telecom.map((v,index)=>
              <div className='col-md-4' key={index}>
                <Card cover={<img alt="example" src={v.thumImg} />}>
                                                    <Meta title={v.title}  />
                </Card>
                </div>
            )}
            </div>
          </TabPane>
        </Tabs>
        
      </div>
    </div>
    </>
  )
}

export default SparesComponent
