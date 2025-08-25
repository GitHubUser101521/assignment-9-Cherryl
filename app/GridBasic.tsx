"use client"
import { Row, Col } from 'antd'

const GridBasic = () => {
  return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Row gutter={20}>
                <Col span={4}>
                    <div className="p-6 bg-white rounded-lg shadow-md h-full">
                        <h2 className="text-xl font-semibold mb-2">Menu</h2>

                        <ul className="space-y-2 text-gray-700">
                            <li>Home</li>
                            <li>About</li>
                            <li>Services</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                </Col>

                <Col span={14}>
                    <div className="p-6 bg-white rounded-lg shadow-md h-full">
                        <h2 className="text-xl font-semibold mb-2">Content</h2>

                        <p className="text-gray-700 text-2xl font-bold">
                            Berita hari ini
                        </p>

                        <p>
                            Demo gesss
                        </p>
                    </div>
                </Col>

                <Col span={6}>
                <div className="p-6 bg-white rounded-lg shadow-md h-full">
                    <h2 className="text-xl font-semibold mb-2">Sidebar</h2>
                    <p className="text-gray-700">
                        Advertisment
                        Iklan woi iklann
                    </p>
                </div>
                </Col>
            </Row>
        </div>
  )
}

export default GridBasic
