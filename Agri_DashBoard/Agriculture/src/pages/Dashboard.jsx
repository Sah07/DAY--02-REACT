import { useState , useEffect} from 'react'
import axios from 'axios'

import {
  CContainer,
  CRow,
  CCol,
} from '@coreui/react'

import AppSidebar from '../components/AppSidebar'
import AppHeader from '../components/AppHeader'
import DashboardCards from '../components/DashboardCards'
import FarmerForm from '../components/FarmerForm'
import FarmerTable from '../components/FarmerTable'


export default function Dashboard() {

  const [farmers, setFarmers] = useState([])


 /* FETCH DATA */

  const fetchFarmers = async () => {

    const res = await axios.get(
      'http://localhost:5000/farmers'
    )

    setFarmers(res.data)
  }

  useEffect(() => {
    fetchFarmers()
  }, [])

  /* ADD FARMER */

  const addFarmer = async (farmer) => {

    await axios.post(
      'http://localhost:5000/farmers',
      {
        farmer_name: farmer.name,
        phone_number: farmer.phone,
        crop: farmer.crop,
        location: farmer.location,
        land_size: farmer.land,
        status: 'Active',
      }
    )

    await fetchFarmers()
  }

  return (
    <div className="d-flex">

      <AppSidebar />

      <div className="main-wrapper">

        <AppHeader />

        <CContainer fluid className="p-4">

          <DashboardCards
            totalFarmers={farmers.length}
          />

          <CRow className="mt-4">

            <CCol lg={4}>
              <FarmerForm
                addFarmer={addFarmer}
              />
            </CCol>

            <CCol lg={8}>
              <FarmerTable
                farmers={farmers}
              />
            </CCol>

          </CRow>

        </CContainer>
      </div>
    </div>
  )
}
