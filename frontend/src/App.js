import React, { useState, useEffect } from "react";
import "@/App.css";
import axios from "axios";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Building2, Users, Glasses, ClipboardList, Package, TruckIcon, Plus, Pencil, Trash2, Search } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [activeTab, setActiveTab] = useState("shops");
  const [shops, setShops] = useState([]);
  const [patients, setPatients] = useState([]);
  const [lenses, setLenses] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderTracking, setOrderTracking] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch data
  const fetchShops = async () => {
    try {
      const response = await axios.get(`${API}/shops`);
      setShops(response.data);
    } catch (error) {
      toast.error("Failed to fetch shops");
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await axios.get(`${API}/patients`);
      setPatients(response.data);
    } catch (error) {
      toast.error("Failed to fetch patients");
    }
  };

  const fetchLenses = async () => {
    try {
      const response = await axios.get(`${API}/lenses`);
      setLenses(response.data);
    } catch (error) {
      toast.error("Failed to fetch lenses");
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const response = await axios.get(`${API}/prescriptions`);
      setPrescriptions(response.data);
    } catch (error) {
      toast.error("Failed to fetch prescriptions");
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API}/orders`);
      setOrders(response.data);
    } catch (error) {
      toast.error("Failed to fetch orders");
    }
  };

  const fetchOrderTracking = async () => {
    try {
      const response = await axios.get(`${API}/order-tracking`);
      setOrderTracking(response.data);
    } catch (error) {
      toast.error("Failed to fetch order tracking");
    }
  };

  useEffect(() => {
    fetchShops();
    fetchPatients();
    fetchLenses();
    fetchPrescriptions();
    fetchOrders();
    fetchOrderTracking();
  }, []);

  return (
    <div className="App">
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 shadow-sm">
          <div className="container mx-auto px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-md">
                <Glasses className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-800" style={{ fontFamily: 'Manrope, sans-serif' }}>Optical Shop Management</h1>
                <p className="text-sm text-slate-500">Complete solution for optical shop operations</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-6 bg-white shadow-sm border border-slate-200 p-1 h-auto">
              <TabsTrigger value="shops" className="flex items-center gap-2 data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-700" data-testid="shops-tab">
                <Building2 className="h-4 w-4" />
                <span className="hidden sm:inline">Shops</span>
              </TabsTrigger>
              <TabsTrigger value="patients" className="flex items-center gap-2 data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-700" data-testid="patients-tab">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Patients</span>
              </TabsTrigger>
              <TabsTrigger value="lenses" className="flex items-center gap-2 data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-700" data-testid="lenses-tab">
                <Glasses className="h-4 w-4" />
                <span className="hidden sm:inline">Lenses</span>
              </TabsTrigger>
              <TabsTrigger value="prescriptions" className="flex items-center gap-2 data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-700" data-testid="prescriptions-tab">
                <ClipboardList className="h-4 w-4" />
                <span className="hidden sm:inline">Prescriptions</span>
              </TabsTrigger>
              <TabsTrigger value="orders" className="flex items-center gap-2 data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-700" data-testid="orders-tab">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">Orders</span>
              </TabsTrigger>
              <TabsTrigger value="tracking" className="flex items-center gap-2 data-[state=active]:bg-cyan-50 data-[state=active]:text-cyan-700" data-testid="tracking-tab">
                <TruckIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Tracking</span>
              </TabsTrigger>
            </TabsList>

            {/* Shops Tab */}
            <TabsContent value="shops" className="mt-6">
              <ShopsManager shops={shops} fetchShops={fetchShops} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </TabsContent>

            {/* Patients Tab */}
            <TabsContent value="patients" className="mt-6">
              <PatientsManager patients={patients} fetchPatients={fetchPatients} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </TabsContent>

            {/* Lenses Tab */}
            <TabsContent value="lenses" className="mt-6">
              <LensesManager lenses={lenses} fetchLenses={fetchLenses} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </TabsContent>

            {/* Prescriptions Tab */}
            <TabsContent value="prescriptions" className="mt-6">
              <PrescriptionsManager prescriptions={prescriptions} patients={patients} fetchPrescriptions={fetchPrescriptions} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders" className="mt-6">
              <OrdersManager orders={orders} prescriptions={prescriptions} shops={shops} lenses={lenses} patients={patients} fetchOrders={fetchOrders} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </TabsContent>

            {/* Tracking Tab */}
            <TabsContent value="tracking" className="mt-6">
              <TrackingManager orderTracking={orderTracking} orders={orders} fetchOrderTracking={fetchOrderTracking} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

// Shops Manager Component
function ShopsManager({ shops, fetchShops, searchTerm, setSearchTerm }) {
  const [open, setOpen] = useState(false);
  const [editingShop, setEditingShop] = useState(null);
  const [formData, setFormData] = useState({
    ShopName: "",
    ContactNo: "",
    Address1: "",
    Address2: "",
    city: "",
    state: "",
    email: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingShop) {
        await axios.put(`${API}/shops/${editingShop.ShopID}`, formData);
        toast.success("Shop updated successfully");
      } else {
        await axios.post(`${API}/shops`, formData);
        toast.success("Shop created successfully");
      }
      setOpen(false);
      resetForm();
      fetchShops();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to save shop");
    }
  };

  const handleDelete = async (shopId) => {
    if (window.confirm("Are you sure you want to delete this shop?")) {
      try {
        await axios.delete(`${API}/shops/${shopId}`);
        toast.success("Shop deleted successfully");
        fetchShops();
      } catch (error) {
        toast.error("Failed to delete shop");
      }
    }
  };

  const resetForm = () => {
    setFormData({
      ShopName: "",
      ContactNo: "",
      Address1: "",
      Address2: "",
      city: "",
      state: "",
      email: ""
    });
    setEditingShop(null);
  };

  const handleEdit = (shop) => {
    setEditingShop(shop);
    setFormData({
      ShopName: shop.ShopName,
      ContactNo: shop.ContactNo,
      Address1: shop.Address1,
      Address2: shop.Address2,
      city: shop.city,
      state: shop.state,
      email: shop.email
    });
    setOpen(true);
  };

  const filteredShops = shops.filter(shop => 
    shop.ShopName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shop.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: 'Manrope, sans-serif' }}>Optical Shops</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search shops..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
              data-testid="search-shops-input"
            />
          </div>
          <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="add-shop-button">
                <Plus className="h-4 w-4 mr-2" />
                Add Shop
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl" data-testid="shop-dialog">
              <DialogHeader>
                <DialogTitle>{editingShop ? "Edit Shop" : "Add New Shop"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="shopName">Shop Name *</Label>
                    <Input
                      id="shopName"
                      value={formData.ShopName}
                      onChange={(e) => setFormData({ ...formData, ShopName: e.target.value })}
                      required
                      data-testid="shop-name-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactNo">Contact Number *</Label>
                    <Input
                      id="contactNo"
                      value={formData.ContactNo}
                      onChange={(e) => setFormData({ ...formData, ContactNo: e.target.value })}
                      required
                      data-testid="shop-contact-input"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="address1">Address Line 1 *</Label>
                    <Input
                      id="address1"
                      value={formData.Address1}
                      onChange={(e) => setFormData({ ...formData, Address1: e.target.value })}
                      required
                      data-testid="shop-address1-input"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="address2">Address Line 2</Label>
                    <Input
                      id="address2"
                      value={formData.Address2}
                      onChange={(e) => setFormData({ ...formData, Address2: e.target.value })}
                      data-testid="shop-address2-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      required
                      data-testid="shop-city-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      required
                      data-testid="shop-state-input"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      data-testid="shop-email-input"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700" data-testid="shop-submit-button">
                    {editingShop ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>ID</TableHead>
              <TableHead>Shop Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>City</TableHead>
              <TableHead>State</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredShops.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-slate-500 py-8">
                  No shops found. Add your first shop to get started.
                </TableCell>
              </TableRow>
            ) : (
              filteredShops.map((shop) => (
                <TableRow key={shop.ShopID} data-testid={`shop-row-${shop.ShopID}`}>
                  <TableCell className="font-medium">{shop.ShopID}</TableCell>
                  <TableCell>{shop.ShopName}</TableCell>
                  <TableCell>{shop.ContactNo}</TableCell>
                  <TableCell>{shop.city}</TableCell>
                  <TableCell>{shop.state}</TableCell>
                  <TableCell>{shop.email}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(shop)}
                        data-testid={`edit-shop-${shop.ShopID}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(shop.ShopID)}
                        className="text-red-600 hover:text-red-700"
                        data-testid={`delete-shop-${shop.ShopID}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Patients Manager Component
function PatientsManager({ patients, fetchPatients, searchTerm, setSearchTerm }) {
  const [open, setOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [formData, setFormData] = useState({
    Name: "",
    Age: "",
    Gender: "",
    ContactNo: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { ...formData, Age: parseInt(formData.Age) };
      if (editingPatient) {
        await axios.put(`${API}/patients/${editingPatient.PatientID}`, data);
        toast.success("Patient updated successfully");
      } else {
        await axios.post(`${API}/patients`, data);
        toast.success("Patient created successfully");
      }
      setOpen(false);
      resetForm();
      fetchPatients();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to save patient");
    }
  };

  const handleDelete = async (patientId) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      try {
        await axios.delete(`${API}/patients/${patientId}`);
        toast.success("Patient deleted successfully");
        fetchPatients();
      } catch (error) {
        toast.error("Failed to delete patient");
      }
    }
  };

  const resetForm = () => {
    setFormData({
      Name: "",
      Age: "",
      Gender: "",
      ContactNo: ""
    });
    setEditingPatient(null);
  };

  const handleEdit = (patient) => {
    setEditingPatient(patient);
    setFormData({
      Name: patient.Name,
      Age: patient.Age.toString(),
      Gender: patient.Gender,
      ContactNo: patient.ContactNo
    });
    setOpen(true);
  };

  const filteredPatients = patients.filter(patient => 
    patient.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.ContactNo.includes(searchTerm)
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: 'Manrope, sans-serif' }}>Patients</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
              data-testid="search-patients-input"
            />
          </div>
          <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="add-patient-button">
                <Plus className="h-4 w-4 mr-2" />
                Add Patient
              </Button>
            </DialogTrigger>
            <DialogContent data-testid="patient-dialog">
              <DialogHeader>
                <DialogTitle>{editingPatient ? "Edit Patient" : "Add New Patient"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.Name}
                      onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
                      required
                      data-testid="patient-name-input"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        value={formData.Age}
                        onChange={(e) => setFormData({ ...formData, Age: e.target.value })}
                        required
                        data-testid="patient-age-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender *</Label>
                      <Select
                        value={formData.Gender}
                        onValueChange={(value) => setFormData({ ...formData, Gender: value })}
                        required
                      >
                        <SelectTrigger data-testid="patient-gender-select">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent position="popper" sideOffset={4}>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactNo">Contact Number *</Label>
                    <Input
                      id="contactNo"
                      value={formData.ContactNo}
                      onChange={(e) => setFormData({ ...formData, ContactNo: e.target.value })}
                      required
                      data-testid="patient-contact-input"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700" data-testid="patient-submit-button">
                    {editingPatient ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Age</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPatients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-slate-500 py-8">
                  No patients found. Add your first patient to get started.
                </TableCell>
              </TableRow>
            ) : (
              filteredPatients.map((patient) => (
                <TableRow key={patient.PatientID} data-testid={`patient-row-${patient.PatientID}`}>
                  <TableCell className="font-medium">{patient.PatientID}</TableCell>
                  <TableCell>{patient.Name}</TableCell>
                  <TableCell>{patient.Age}</TableCell>
                  <TableCell>{patient.Gender}</TableCell>
                  <TableCell>{patient.ContactNo}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(patient)}
                        data-testid={`edit-patient-${patient.PatientID}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(patient.PatientID)}
                        className="text-red-600 hover:text-red-700"
                        data-testid={`delete-patient-${patient.PatientID}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Lenses Manager Component
function LensesManager({ lenses, fetchLenses, searchTerm, setSearchTerm }) {
  const [open, setOpen] = useState(false);
  const [editingLens, setEditingLens] = useState(null);
  const [formData, setFormData] = useState({
    lenstype: "",
    material: "",
    colour: "",
    coating: "",
    otherspec: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLens) {
        await axios.put(`${API}/lenses/${editingLens.lensID}`, formData);
        toast.success("Lens updated successfully");
      } else {
        await axios.post(`${API}/lenses`, formData);
        toast.success("Lens created successfully");
      }
      setOpen(false);
      resetForm();
      fetchLenses();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to save lens");
    }
  };

  const handleDelete = async (lensId) => {
    if (window.confirm("Are you sure you want to delete this lens?")) {
      try {
        await axios.delete(`${API}/lenses/${lensId}`);
        toast.success("Lens deleted successfully");
        fetchLenses();
      } catch (error) {
        toast.error("Failed to delete lens");
      }
    }
  };

  const resetForm = () => {
    setFormData({
      lenstype: "",
      material: "",
      colour: "",
      coating: "",
      otherspec: ""
    });
    setEditingLens(null);
  };

  const handleEdit = (lens) => {
    setEditingLens(lens);
    setFormData({
      lenstype: lens.lenstype,
      material: lens.material,
      colour: lens.colour,
      coating: lens.coating,
      otherspec: lens.otherspec
    });
    setOpen(true);
  };

  const filteredLenses = lenses.filter(lens => 
    lens.lenstype.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lens.material.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: 'Manrope, sans-serif' }}>Lens Inventory</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search lenses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
              data-testid="search-lenses-input"
            />
          </div>
          <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="add-lens-button">
                <Plus className="h-4 w-4 mr-2" />
                Add Lens
              </Button>
            </DialogTrigger>
            <DialogContent data-testid="lens-dialog">
              <DialogHeader>
                <DialogTitle>{editingLens ? "Edit Lens" : "Add New Lens"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="lenstype">Lens Type *</Label>
                      <Input
                        id="lenstype"
                        value={formData.lenstype}
                        onChange={(e) => setFormData({ ...formData, lenstype: e.target.value })}
                        required
                        data-testid="lens-type-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="material">Material *</Label>
                      <Input
                        id="material"
                        value={formData.material}
                        onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                        required
                        data-testid="lens-material-input"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="colour">Colour *</Label>
                      <Input
                        id="colour"
                        value={formData.colour}
                        onChange={(e) => setFormData({ ...formData, colour: e.target.value })}
                        required
                        data-testid="lens-colour-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="coating">Coating *</Label>
                      <Input
                        id="coating"
                        value={formData.coating}
                        onChange={(e) => setFormData({ ...formData, coating: e.target.value })}
                        required
                        data-testid="lens-coating-input"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="otherspec">Other Specifications</Label>
                    <Input
                      id="otherspec"
                      value={formData.otherspec}
                      onChange={(e) => setFormData({ ...formData, otherspec: e.target.value })}
                      data-testid="lens-otherspec-input"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700" data-testid="lens-submit-button">
                    {editingLens ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Material</TableHead>
              <TableHead>Colour</TableHead>
              <TableHead>Coating</TableHead>
              <TableHead>Other Specs</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-slate-500 py-8">
                  No lenses found. Add your first lens to get started.
                </TableCell>
              </TableRow>
            ) : (
              filteredLenses.map((lens) => (
                <TableRow key={lens.lensID} data-testid={`lens-row-${lens.lensID}`}>
                  <TableCell className="font-medium">{lens.lensID}</TableCell>
                  <TableCell>{lens.lenstype}</TableCell>
                  <TableCell>{lens.material}</TableCell>
                  <TableCell>{lens.colour}</TableCell>
                  <TableCell>{lens.coating}</TableCell>
                  <TableCell>{lens.otherspec || "-"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(lens)}
                        data-testid={`edit-lens-${lens.lensID}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(lens.lensID)}
                        className="text-red-600 hover:text-red-700"
                        data-testid={`delete-lens-${lens.lensID}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Prescriptions Manager Component
function PrescriptionsManager({ prescriptions, patients, fetchPrescriptions, searchTerm, setSearchTerm }) {
  const [open, setOpen] = useState(false);
  const [editingPrescription, setEditingPrescription] = useState(null);
  const [formData, setFormData] = useState({
    PatientID: "",
    Spherical_Left: "",
    Spherical_Right: "",
    Cylindrical_Left: "",
    Cylindrical_Right: "",
    Addition: "",
    prescriptiondate: "",
    axisleft: "",
    axisright: "",
    othernotes: ""
  });
  const [selectedDate, setSelectedDate] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        PatientID: parseInt(formData.PatientID),
        Spherical_Left: parseFloat(formData.Spherical_Left),
        Spherical_Right: parseFloat(formData.Spherical_Right),
        Cylindrical_Left: parseFloat(formData.Cylindrical_Left),
        Cylindrical_Right: parseFloat(formData.Cylindrical_Right),
        Addition: parseFloat(formData.Addition),
        axisleft: parseInt(formData.axisleft),
        axisright: parseInt(formData.axisright)
      };
      if (editingPrescription) {
        await axios.put(`${API}/prescriptions/${editingPrescription.PrescriptionID}`, data);
        toast.success("Prescription updated successfully");
      } else {
        await axios.post(`${API}/prescriptions`, data);
        toast.success("Prescription created successfully");
      }
      setOpen(false);
      resetForm();
      fetchPrescriptions();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to save prescription");
    }
  };

  const handleDelete = async (prescriptionId) => {
    if (window.confirm("Are you sure you want to delete this prescription?")) {
      try {
        await axios.delete(`${API}/prescriptions/${prescriptionId}`);
        toast.success("Prescription deleted successfully");
        fetchPrescriptions();
      } catch (error) {
        toast.error("Failed to delete prescription");
      }
    }
  };

  const resetForm = () => {
    setFormData({
      PatientID: "",
      Spherical_Left: "",
      Spherical_Right: "",
      Cylindrical_Left: "",
      Cylindrical_Right: "",
      Addition: "",
      prescriptiondate: "",
      axisleft: "",
      axisright: "",
      othernotes: ""
    });
    setSelectedDate(null);
    setEditingPrescription(null);
  };

  const handleEdit = (prescription) => {
    setEditingPrescription(prescription);
    setFormData({
      PatientID: prescription.PatientID.toString(),
      Spherical_Left: prescription.Spherical_Left.toString(),
      Spherical_Right: prescription.Spherical_Right.toString(),
      Cylindrical_Left: prescription.Cylindrical_Left.toString(),
      Cylindrical_Right: prescription.Cylindrical_Right.toString(),
      Addition: prescription.Addition.toString(),
      prescriptiondate: prescription.prescriptiondate,
      axisleft: prescription.axisleft.toString(),
      axisright: prescription.axisright.toString(),
      othernotes: prescription.othernotes
    });
    setSelectedDate(new Date(prescription.prescriptiondate));
    setOpen(true);
  };

  const getPatientName = (patientId) => {
    const patient = patients.find(p => p.PatientID === patientId);
    return patient ? patient.Name : `Patient ${patientId}`;
  };

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const patientName = getPatientName(prescription.PatientID);
    return patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           prescription.PrescriptionID.toString().includes(searchTerm);
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: 'Manrope, sans-serif' }}>Prescriptions</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search prescriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
              data-testid="search-prescriptions-input"
            />
          </div>
          <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="add-prescription-button">
                <Plus className="h-4 w-4 mr-2" />
                Add Prescription
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" data-testid="prescription-dialog">
              <DialogHeader>
                <DialogTitle>{editingPrescription ? "Edit Prescription" : "Add New Prescription"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="patientId">Patient *</Label>
                    <Select
                      value={formData.PatientID}
                      onValueChange={(value) => setFormData({ ...formData, PatientID: value })}
                      required
                    >
                      <SelectTrigger data-testid="prescription-patient-select">
                        <SelectValue placeholder="Select patient" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map((patient) => (
                          <SelectItem key={patient.PatientID} value={patient.PatientID.toString()}>
                            {patient.Name} (ID: {patient.PatientID})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="font-semibold">Left Eye</Label>
                    </div>
                    <div className="space-y-2">
                      <Label className="font-semibold">Right Eye</Label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="sphericalLeft">Spherical *</Label>
                      <Input
                        id="sphericalLeft"
                        type="number"
                        step="0.01"
                        value={formData.Spherical_Left}
                        onChange={(e) => setFormData({ ...formData, Spherical_Left: e.target.value })}
                        required
                        data-testid="prescription-spherical-left-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sphericalRight">Spherical *</Label>
                      <Input
                        id="sphericalRight"
                        type="number"
                        step="0.01"
                        value={formData.Spherical_Right}
                        onChange={(e) => setFormData({ ...formData, Spherical_Right: e.target.value })}
                        required
                        data-testid="prescription-spherical-right-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cylindricalLeft">Cylindrical *</Label>
                      <Input
                        id="cylindricalLeft"
                        type="number"
                        step="0.01"
                        value={formData.Cylindrical_Left}
                        onChange={(e) => setFormData({ ...formData, Cylindrical_Left: e.target.value })}
                        required
                        data-testid="prescription-cylindrical-left-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cylindricalRight">Cylindrical *</Label>
                      <Input
                        id="cylindricalRight"
                        type="number"
                        step="0.01"
                        value={formData.Cylindrical_Right}
                        onChange={(e) => setFormData({ ...formData, Cylindrical_Right: e.target.value })}
                        required
                        data-testid="prescription-cylindrical-right-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="axisleft">Axis *</Label>
                      <Input
                        id="axisleft"
                        type="number"
                        value={formData.axisleft}
                        onChange={(e) => setFormData({ ...formData, axisleft: e.target.value })}
                        required
                        data-testid="prescription-axis-left-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="axisright">Axis *</Label>
                      <Input
                        id="axisright"
                        type="number"
                        value={formData.axisright}
                        onChange={(e) => setFormData({ ...formData, axisright: e.target.value })}
                        required
                        data-testid="prescription-axis-right-input"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="addition">Addition *</Label>
                    <Input
                      id="addition"
                      type="number"
                      step="0.01"
                      value={formData.Addition}
                      onChange={(e) => setFormData({ ...formData, Addition: e.target.value })}
                      required
                      data-testid="prescription-addition-input"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Prescription Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                          data-testid="prescription-date-button"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={(date) => {
                            setSelectedDate(date);
                            setFormData({ ...formData, prescriptiondate: format(date, "yyyy-MM-dd") });
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="othernotes">Other Notes</Label>
                    <Input
                      id="othernotes"
                      value={formData.othernotes}
                      onChange={(e) => setFormData({ ...formData, othernotes: e.target.value })}
                      data-testid="prescription-notes-input"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700" data-testid="prescription-submit-button">
                    {editingPrescription ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>ID</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>SPH (L/R)</TableHead>
              <TableHead>CYL (L/R)</TableHead>
              <TableHead>Axis (L/R)</TableHead>
              <TableHead>Addition</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPrescriptions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-slate-500 py-8">
                  No prescriptions found. Add your first prescription to get started.
                </TableCell>
              </TableRow>
            ) : (
              filteredPrescriptions.map((prescription) => (
                <TableRow key={prescription.PrescriptionID} data-testid={`prescription-row-${prescription.PrescriptionID}`}>
                  <TableCell className="font-medium">{prescription.PrescriptionID}</TableCell>
                  <TableCell>{getPatientName(prescription.PatientID)}</TableCell>
                  <TableCell>{prescription.Spherical_Left} / {prescription.Spherical_Right}</TableCell>
                  <TableCell>{prescription.Cylindrical_Left} / {prescription.Cylindrical_Right}</TableCell>
                  <TableCell>{prescription.axisleft} / {prescription.axisright}</TableCell>
                  <TableCell>{prescription.Addition}</TableCell>
                  <TableCell>{prescription.prescriptiondate}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(prescription)}
                        data-testid={`edit-prescription-${prescription.PrescriptionID}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(prescription.PrescriptionID)}
                        className="text-red-600 hover:text-red-700"
                        data-testid={`delete-prescription-${prescription.PrescriptionID}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Orders Manager Component
function OrdersManager({ orders, prescriptions, shops, lenses, patients, fetchOrders, searchTerm, setSearchTerm }) {
  const [open, setOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [formData, setFormData] = useState({
    PrescriptionID: "",
    shopId: "",
    lensId: "",
    OrderDate: "",
    DeliveryDate: "",
    Status: ""
  });
  const [orderDate, setOrderDate] = useState(null);
  const [deliveryDate, setDeliveryDate] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        PrescriptionID: parseInt(formData.PrescriptionID),
        shopId: parseInt(formData.shopId),
        lensId: parseInt(formData.lensId)
      };
      if (editingOrder) {
        await axios.put(`${API}/orders/${editingOrder.OrderID}`, data);
        toast.success("Order updated successfully");
      } else {
        await axios.post(`${API}/orders`, data);
        toast.success("Order created successfully");
      }
      setOpen(false);
      resetForm();
      fetchOrders();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to save order");
    }
  };

  const handleDelete = async (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        await axios.delete(`${API}/orders/${orderId}`);
        toast.success("Order deleted successfully");
        fetchOrders();
      } catch (error) {
        toast.error("Failed to delete order");
      }
    }
  };

  const resetForm = () => {
    setFormData({
      PrescriptionID: "",
      shopId: "",
      lensId: "",
      OrderDate: "",
      DeliveryDate: "",
      Status: ""
    });
    setOrderDate(null);
    setDeliveryDate(null);
    setEditingOrder(null);
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setFormData({
      PrescriptionID: order.PrescriptionID.toString(),
      shopId: order.shopId.toString(),
      lensId: order.lensId.toString(),
      OrderDate: order.OrderDate,
      DeliveryDate: order.DeliveryDate,
      Status: order.Status
    });
    setOrderDate(new Date(order.OrderDate));
    setDeliveryDate(new Date(order.DeliveryDate));
    setOpen(true);
  };

  const getPatientName = (prescriptionId) => {
    const prescription = prescriptions.find(p => p.PrescriptionID === prescriptionId);
    if (prescription) {
      const patient = patients.find(p => p.PatientID === prescription.PatientID);
      return patient ? patient.Name : `Patient ${prescription.PatientID}`;
    }
    return `Prescription ${prescriptionId}`;
  };

  const getShopName = (shopId) => {
    const shop = shops.find(s => s.ShopID === shopId);
    return shop ? shop.ShopName : `Shop ${shopId}`;
  };

  const getLensType = (lensId) => {
    const lens = lenses.find(l => l.lensID === lensId);
    return lens ? lens.lenstype : `Lens ${lensId}`;
  };

  const filteredOrders = orders.filter(order => {
    const patientName = getPatientName(order.PrescriptionID);
    const shopName = getShopName(order.shopId);
    return patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           shopName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           order.Status.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: 'Manrope, sans-serif' }}>Orders</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
              data-testid="search-orders-input"
            />
          </div>
          <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="add-order-button">
                <Plus className="h-4 w-4 mr-2" />
                Add Order
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl" data-testid="order-dialog">
              <DialogHeader>
                <DialogTitle>{editingOrder ? "Edit Order" : "Add New Order"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="prescriptionId">Prescription *</Label>
                    <Select
                      value={formData.PrescriptionID}
                      onValueChange={(value) => setFormData({ ...formData, PrescriptionID: value })}
                      required
                    >
                      <SelectTrigger data-testid="order-prescription-select">
                        <SelectValue placeholder="Select prescription" />
                      </SelectTrigger>
                      <SelectContent>
                        {prescriptions.map((prescription) => {
                          const patient = patients.find(p => p.PatientID === prescription.PatientID);
                          return (
                            <SelectItem key={prescription.PrescriptionID} value={prescription.PrescriptionID.toString()}>
                              Prescription #{prescription.PrescriptionID} - {patient?.Name || `Patient ${prescription.PatientID}`}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="shopId">Optical Shop *</Label>
                    <Select
                      value={formData.shopId}
                      onValueChange={(value) => setFormData({ ...formData, shopId: value })}
                      required
                    >
                      <SelectTrigger data-testid="order-shop-select">
                        <SelectValue placeholder="Select shop" />
                      </SelectTrigger>
                      <SelectContent>
                        {shops.map((shop) => (
                          <SelectItem key={shop.ShopID} value={shop.ShopID.toString()}>
                            {shop.ShopName} - {shop.city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lensId">Lens *</Label>
                    <Select
                      value={formData.lensId}
                      onValueChange={(value) => setFormData({ ...formData, lensId: value })}
                      required
                    >
                      <SelectTrigger data-testid="order-lens-select">
                        <SelectValue placeholder="Select lens" />
                      </SelectTrigger>
                      <SelectContent>
                        {lenses.map((lens) => (
                          <SelectItem key={lens.lensID} value={lens.lensID.toString()}>
                            {lens.lenstype} - {lens.material} ({lens.colour})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Order Date *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                            data-testid="order-date-button"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {orderDate ? format(orderDate, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={orderDate}
                            onSelect={(date) => {
                              setOrderDate(date);
                              setFormData({ ...formData, OrderDate: format(date, "yyyy-MM-dd") });
                            }}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label>Delivery Date *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                            data-testid="delivery-date-button"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {deliveryDate ? format(deliveryDate, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={deliveryDate}
                            onSelect={(date) => {
                              setDeliveryDate(date);
                              setFormData({ ...formData, DeliveryDate: format(date, "yyyy-MM-dd") });
                            }}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status *</Label>
                    <Select
                      value={formData.Status}
                      onValueChange={(value) => setFormData({ ...formData, Status: value })}
                      required
                    >
                      <SelectTrigger data-testid="order-status-select">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Processing">Processing</SelectItem>
                        <SelectItem value="Ready">Ready</SelectItem>
                        <SelectItem value="Dispatched">Dispatched</SelectItem>
                        <SelectItem value="Delivered">Delivered</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700" data-testid="order-submit-button">
                    {editingOrder ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>Order ID</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Shop</TableHead>
              <TableHead>Lens Type</TableHead>
              <TableHead>Order Date</TableHead>
              <TableHead>Delivery Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-slate-500 py-8">
                  No orders found. Add your first order to get started.
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order) => (
                <TableRow key={order.OrderID} data-testid={`order-row-${order.OrderID}`}>
                  <TableCell className="font-medium">{order.OrderID}</TableCell>
                  <TableCell>{getPatientName(order.PrescriptionID)}</TableCell>
                  <TableCell>{getShopName(order.shopId)}</TableCell>
                  <TableCell>{getLensType(order.lensId)}</TableCell>
                  <TableCell>{order.OrderDate}</TableCell>
                  <TableCell>{order.DeliveryDate}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.Status === "Delivered" ? "bg-green-100 text-green-700" :
                      order.Status === "Dispatched" ? "bg-blue-100 text-blue-700" :
                      order.Status === "Ready" ? "bg-cyan-100 text-cyan-700" :
                      order.Status === "Processing" ? "bg-yellow-100 text-yellow-700" :
                      order.Status === "Cancelled" ? "bg-red-100 text-red-700" :
                      "bg-slate-100 text-slate-700"
                    }`}>
                      {order.Status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(order)}
                        data-testid={`edit-order-${order.OrderID}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(order.OrderID)}
                        className="text-red-600 hover:text-red-700"
                        data-testid={`delete-order-${order.OrderID}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Tracking Manager Component
function TrackingManager({ orderTracking, orders, fetchOrderTracking, searchTerm, setSearchTerm }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    OrderID: "",
    UpdatedDate: "",
    Status: "",
    updatedby: ""
  });
  const [updatedDate, setUpdatedDate] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        OrderID: parseInt(formData.OrderID)
      };
      await axios.post(`${API}/order-tracking`, data);
      toast.success("Tracking update added successfully");
      setOpen(false);
      resetForm();
      fetchOrderTracking();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to add tracking update");
    }
  };

  const resetForm = () => {
    setFormData({
      OrderID: "",
      UpdatedDate: "",
      Status: "",
      updatedby: ""
    });
    setUpdatedDate(null);
  };

  const filteredTracking = orderTracking.filter(tracking => {
    const searchLower = searchTerm.toLowerCase();
    return tracking.OrderID.toString().includes(searchLower) ||
           tracking.Status.toLowerCase().includes(searchLower) ||
           tracking.updatedby.toLowerCase().includes(searchLower);
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-slate-800" style={{ fontFamily: 'Manrope, sans-serif' }}>Order Tracking</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search tracking..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
              data-testid="search-tracking-input"
            />
          </div>
          <Dialog open={open} onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button className="bg-cyan-600 hover:bg-cyan-700" data-testid="add-tracking-button">
                <Plus className="h-4 w-4 mr-2" />
                Add Update
              </Button>
            </DialogTrigger>
            <DialogContent data-testid="tracking-dialog">
              <DialogHeader>
                <DialogTitle>Add Tracking Update</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="orderId">Order *</Label>
                    <Select
                      value={formData.OrderID}
                      onValueChange={(value) => setFormData({ ...formData, OrderID: value })}
                      required
                    >
                      <SelectTrigger data-testid="tracking-order-select">
                        <SelectValue placeholder="Select order" />
                      </SelectTrigger>
                      <SelectContent>
                        {orders.map((order) => (
                          <SelectItem key={order.OrderID} value={order.OrderID.toString()}>
                            Order #{order.OrderID} - {order.Status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Update Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                          data-testid="tracking-date-button"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {updatedDate ? format(updatedDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={updatedDate}
                          onSelect={(date) => {
                            setUpdatedDate(date);
                            setFormData({ ...formData, UpdatedDate: format(date, "yyyy-MM-dd") });
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status *</Label>
                    <Select
                      value={formData.Status}
                      onValueChange={(value) => setFormData({ ...formData, Status: value })}
                      required
                    >
                      <SelectTrigger data-testid="tracking-status-select">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Order Received">Order Received</SelectItem>
                        <SelectItem value="Processing">Processing</SelectItem>
                        <SelectItem value="Quality Check">Quality Check</SelectItem>
                        <SelectItem value="Ready for Pickup">Ready for Pickup</SelectItem>
                        <SelectItem value="Out for Delivery">Out for Delivery</SelectItem>
                        <SelectItem value="Delivered">Delivered</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="updatedby">Updated By *</Label>
                    <Input
                      id="updatedby"
                      value={formData.updatedby}
                      onChange={(e) => setFormData({ ...formData, updatedby: e.target.value })}
                      required
                      data-testid="tracking-updatedby-input"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700" data-testid="tracking-submit-button">
                    Add Update
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>Tracking ID</TableHead>
              <TableHead>Order ID</TableHead>
              <TableHead>Updated Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Updated By</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTracking.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-slate-500 py-8">
                  No tracking updates found. Add your first update to get started.
                </TableCell>
              </TableRow>
            ) : (
              filteredTracking.map((tracking) => (
                <TableRow key={tracking.TrackingID} data-testid={`tracking-row-${tracking.TrackingID}`}>
                  <TableCell className="font-medium">{tracking.TrackingID}</TableCell>
                  <TableCell>{tracking.OrderID}</TableCell>
                  <TableCell>{tracking.UpdatedDate}</TableCell>
                  <TableCell>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-cyan-100 text-cyan-700">
                      {tracking.Status}
                    </span>
                  </TableCell>
                  <TableCell>{tracking.updatedby}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default App;