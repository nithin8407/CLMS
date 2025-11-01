import requests
import sys
from datetime import datetime, date
import json

class OpticalShopAPITester:
    def __init__(self, base_url="https://visiondb-1.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.created_ids = {
            'shops': [],
            'patients': [],
            'lenses': [],
            'prescriptions': [],
            'orders': [],
            'tracking': []
        }

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return True, response.json() if response.text else {}
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_shops_crud(self):
        """Test Optical Shops CRUD operations"""
        print("\n" + "="*50)
        print("TESTING OPTICAL SHOPS CRUD")
        print("="*50)
        
        # Test GET all shops (initially empty)
        success, shops = self.run_test("Get All Shops", "GET", "shops", 200)
        
        # Test CREATE shop
        shop_data = {
            "ShopName": "Vision Care Center",
            "ContactNo": "9876543210",
            "Address1": "123 Main Street",
            "Address2": "Near City Mall",
            "city": "Mumbai",
            "state": "Maharashtra",
            "email": "info@visioncare.com"
        }
        success, created_shop = self.run_test("Create Shop", "POST", "shops", 200, shop_data)
        if success and 'ShopID' in created_shop:
            shop_id = created_shop['ShopID']
            self.created_ids['shops'].append(shop_id)
            
            # Test GET specific shop
            self.run_test(f"Get Shop {shop_id}", "GET", f"shops/{shop_id}", 200)
            
            # Test UPDATE shop
            updated_data = shop_data.copy()
            updated_data['ShopName'] = "Updated Vision Care Center"
            self.run_test(f"Update Shop {shop_id}", "PUT", f"shops/{shop_id}", 200, updated_data)
            
            # Test DELETE shop (will do at end)
            return shop_id
        return None

    def test_patients_crud(self):
        """Test Patients CRUD operations"""
        print("\n" + "="*50)
        print("TESTING PATIENTS CRUD")
        print("="*50)
        
        # Test GET all patients
        self.run_test("Get All Patients", "GET", "patients", 200)
        
        # Test CREATE patient
        patient_data = {
            "Name": "John Doe",
            "Age": 35,
            "Gender": "Male",
            "ContactNo": "9876543210"
        }
        success, created_patient = self.run_test("Create Patient", "POST", "patients", 200, patient_data)
        if success and 'PatientID' in created_patient:
            patient_id = created_patient['PatientID']
            self.created_ids['patients'].append(patient_id)
            
            # Test GET specific patient
            self.run_test(f"Get Patient {patient_id}", "GET", f"patients/{patient_id}", 200)
            
            # Test UPDATE patient
            updated_data = patient_data.copy()
            updated_data['Name'] = "John Smith"
            self.run_test(f"Update Patient {patient_id}", "PUT", f"patients/{patient_id}", 200, updated_data)
            
            return patient_id
        return None

    def test_lenses_crud(self):
        """Test Lenses CRUD operations"""
        print("\n" + "="*50)
        print("TESTING LENSES CRUD")
        print("="*50)
        
        # Test GET all lenses
        self.run_test("Get All Lenses", "GET", "lenses", 200)
        
        # Test CREATE lens
        lens_data = {
            "lenstype": "Progressive",
            "material": "Polycarbonate",
            "colour": "Clear",
            "coating": "Anti-reflective",
            "otherspec": "UV Protection"
        }
        success, created_lens = self.run_test("Create Lens", "POST", "lenses", 200, lens_data)
        if success and 'lensID' in created_lens:
            lens_id = created_lens['lensID']
            self.created_ids['lenses'].append(lens_id)
            
            # Test GET specific lens
            self.run_test(f"Get Lens {lens_id}", "GET", f"lenses/{lens_id}", 200)
            
            # Test UPDATE lens
            updated_data = lens_data.copy()
            updated_data['lenstype'] = "Bifocal"
            self.run_test(f"Update Lens {lens_id}", "PUT", f"lenses/{lens_id}", 200, updated_data)
            
            return lens_id
        return None

    def test_prescriptions_crud(self, patient_id):
        """Test Prescriptions CRUD operations"""
        print("\n" + "="*50)
        print("TESTING PRESCRIPTIONS CRUD")
        print("="*50)
        
        if not patient_id:
            print("❌ Cannot test prescriptions without valid patient ID")
            return None
            
        # Test GET all prescriptions
        self.run_test("Get All Prescriptions", "GET", "prescriptions", 200)
        
        # Test CREATE prescription
        prescription_data = {
            "PatientID": patient_id,
            "Spherical_Left": -2.5,
            "Spherical_Right": -2.0,
            "Cylindrical_Left": -0.5,
            "Cylindrical_Right": -0.75,
            "Addition": 1.5,
            "prescriptiondate": "2024-01-15",
            "axisleft": 90,
            "axisright": 85,
            "othernotes": "Regular checkup required"
        }
        success, created_prescription = self.run_test("Create Prescription", "POST", "prescriptions", 200, prescription_data)
        if success and 'PrescriptionID' in created_prescription:
            prescription_id = created_prescription['PrescriptionID']
            self.created_ids['prescriptions'].append(prescription_id)
            
            # Test GET specific prescription
            self.run_test(f"Get Prescription {prescription_id}", "GET", f"prescriptions/{prescription_id}", 200)
            
            # Test UPDATE prescription
            updated_data = prescription_data.copy()
            updated_data['Spherical_Left'] = -3.0
            self.run_test(f"Update Prescription {prescription_id}", "PUT", f"prescriptions/{prescription_id}", 200, updated_data)
            
            return prescription_id
        return None

    def test_orders_crud(self, prescription_id, shop_id, lens_id):
        """Test Orders CRUD operations"""
        print("\n" + "="*50)
        print("TESTING ORDERS CRUD")
        print("="*50)
        
        if not all([prescription_id, shop_id, lens_id]):
            print("❌ Cannot test orders without valid prescription, shop, and lens IDs")
            return None
            
        # Test GET all orders
        self.run_test("Get All Orders", "GET", "orders", 200)
        
        # Test CREATE order
        order_data = {
            "PrescriptionID": prescription_id,
            "shopId": shop_id,
            "lensId": lens_id,
            "OrderDate": "2024-01-15",
            "DeliveryDate": "2024-01-25",
            "Status": "Pending"
        }
        success, created_order = self.run_test("Create Order", "POST", "orders", 200, order_data)
        if success and 'OrderID' in created_order:
            order_id = created_order['OrderID']
            self.created_ids['orders'].append(order_id)
            
            # Test GET specific order
            self.run_test(f"Get Order {order_id}", "GET", f"orders/{order_id}", 200)
            
            # Test UPDATE order
            updated_data = order_data.copy()
            updated_data['Status'] = "Processing"
            self.run_test(f"Update Order {order_id}", "PUT", f"orders/{order_id}", 200, updated_data)
            
            return order_id
        return None

    def test_order_tracking_crud(self, order_id):
        """Test Order Tracking CRUD operations"""
        print("\n" + "="*50)
        print("TESTING ORDER TRACKING CRUD")
        print("="*50)
        
        if not order_id:
            print("❌ Cannot test order tracking without valid order ID")
            return None
            
        # Test GET all tracking
        self.run_test("Get All Order Tracking", "GET", "order-tracking", 200)
        
        # Test CREATE tracking
        tracking_data = {
            "OrderID": order_id,
            "UpdatedDate": "2024-01-16",
            "Status": "Processing",
            "updatedby": "Admin"
        }
        success, created_tracking = self.run_test("Create Order Tracking", "POST", "order-tracking", 200, tracking_data)
        if success and 'TrackingID' in created_tracking:
            tracking_id = created_tracking['TrackingID']
            self.created_ids['tracking'].append(tracking_id)
            
            # Test GET tracking by order
            self.run_test(f"Get Tracking for Order {order_id}", "GET", f"order-tracking/order/{order_id}", 200)
            
            return tracking_id
        return None

    def test_error_cases(self):
        """Test error handling"""
        print("\n" + "="*50)
        print("TESTING ERROR CASES")
        print("="*50)
        
        # Test 404 errors
        self.run_test("Get Non-existent Shop", "GET", "shops/99999", 404)
        self.run_test("Get Non-existent Patient", "GET", "patients/99999", 404)
        self.run_test("Get Non-existent Lens", "GET", "lenses/99999", 404)
        self.run_test("Get Non-existent Prescription", "GET", "prescriptions/99999", 404)
        self.run_test("Get Non-existent Order", "GET", "orders/99999", 404)
        
        # Test creating prescription with invalid patient
        invalid_prescription = {
            "PatientID": 99999,
            "Spherical_Left": -2.5,
            "Spherical_Right": -2.0,
            "Cylindrical_Left": -0.5,
            "Cylindrical_Right": -0.75,
            "Addition": 1.5,
            "prescriptiondate": "2024-01-15",
            "axisleft": 90,
            "axisright": 85
        }
        self.run_test("Create Prescription with Invalid Patient", "POST", "prescriptions", 404, invalid_prescription)

    def cleanup_test_data(self):
        """Clean up created test data"""
        print("\n" + "="*50)
        print("CLEANING UP TEST DATA")
        print("="*50)
        
        # Delete in reverse order due to dependencies
        for tracking_id in self.created_ids['tracking']:
            # Note: No delete endpoint for tracking, which is fine
            pass
            
        for order_id in self.created_ids['orders']:
            self.run_test(f"Delete Order {order_id}", "DELETE", f"orders/{order_id}", 200)
            
        for prescription_id in self.created_ids['prescriptions']:
            self.run_test(f"Delete Prescription {prescription_id}", "DELETE", f"prescriptions/{prescription_id}", 200)
            
        for lens_id in self.created_ids['lenses']:
            self.run_test(f"Delete Lens {lens_id}", "DELETE", f"lenses/{lens_id}", 200)
            
        for patient_id in self.created_ids['patients']:
            self.run_test(f"Delete Patient {patient_id}", "DELETE", f"patients/{patient_id}", 200)
            
        for shop_id in self.created_ids['shops']:
            self.run_test(f"Delete Shop {shop_id}", "DELETE", f"shops/{shop_id}", 200)

def main():
    print("🏥 Starting Optical Shop Management System API Tests")
    print("=" * 60)
    
    tester = OpticalShopAPITester()
    
    # Test root endpoint
    tester.run_test("API Root", "GET", "", 200)
    
    # Test all CRUD operations
    shop_id = tester.test_shops_crud()
    patient_id = tester.test_patients_crud()
    lens_id = tester.test_lenses_crud()
    prescription_id = tester.test_prescriptions_crud(patient_id)
    order_id = tester.test_orders_crud(prescription_id, shop_id, lens_id)
    tracking_id = tester.test_order_tracking_crud(order_id)
    
    # Test error cases
    tester.test_error_cases()
    
    # Clean up test data
    tester.cleanup_test_data()
    
    # Print final results
    print("\n" + "="*60)
    print("📊 FINAL TEST RESULTS")
    print("="*60)
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("❌ Some tests failed!")
        return 1

if __name__ == "__main__":
    sys.exit(main())