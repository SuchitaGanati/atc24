import React from 'react';
import { Card } from 'antd';
const {Meta} = Card

function SparesComponent() {
  return (
    <>
    <div className='spare-pro'>
    <div className='container'>
      <div className='row'>
        <div className='col-md-4'>
        <Card cover={<img alt="example" src="/images/products/cylinderliner.jpg" />}>
                                            <Meta title="Cylinder liner"  />
                                        </Card>
        </div>
        <div className='col-md-4'>
        <Card cover={<img alt="example" src="/images/products/pistonrigset.jpg" />}>
                                            <Meta title="Piston rig set"  />
                                        </Card>
        </div>
        <div className='col-md-4'>
        <Card cover={<img alt="example" src="/images/products/uppergasket.jpg" />}>
                                            <Meta title="Upper gasket kit"  />
                                        </Card>
        </div>
        <div className='col-md-4'>
        <Card cover={<img alt="example" src="/images/products/mainbearingset.jpg" />}>
                                            <Meta title="Main bearing set"  />
                                        </Card>
        </div>
        <div className='col-md-4'>
        <Card cover={<img alt="example" src="/images/products/connectingset.jpg" />}>
                                            <Meta title="Connecting bearing set"  />
                                        </Card>
        </div>
      </div>
    </div>
    </div>
    </>
  )
}

export default SparesComponent
