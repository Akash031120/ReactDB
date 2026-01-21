// export const fetchUsers = async () => {
//   const response = await fetch('https://localhost:5000/users');
//   return await response.json();
// };


export const fetchUsers = async () => {
  return Promise.resolve([
    {
      id: 1,
      name: "John Doe",
      age: 30,
      email: "john@gmail.com",
      address: "Aalandur Main Road",
      streetNo: "12A",
      city: "Chennai",
      pincode: "600001",
      latitude: "13.0827",
      longitude: "80.2707",
      companyName: "ABC Pvt Ltd",
      companyEmail: "contact@abc.com",
      mobile: "9876543210"
    },
    {
      id: 2,
      name: "Jane Smith",
      age: 28,
      email: "jane@gmail.com",
      address: "Park Street",
      streetNo: "45B",
      city: "Bangalore",
      pincode: "560001",
      latitude: "12.9716",
      longitude: "77.5946",
      companyName: "XYZ Corp",
      companyEmail: "info@xyz.com",
      mobile: "9123456780"
    },
       {
      id: 3,
      name: "Jack Sparow",
      age: 35,
      email: "jack@gmail.com",
      address: "4th Road",
      streetNo: "50A",
      city: "Delhi",
      pincode: "378920",
      latitude: "21.03461",
      longitude: "82.2707",
      companyName: "mock Pvt Ltd",
      companyEmail: "server@abc.com",
      mobile: "9876543210"
    },
      {
      id: 4,
      name: "Roman",
      age: 25,
      email: "roman@gmail.com",
      address: "Washington Road",
      streetNo: "122A",
      city: "England",
      pincode: "763321",
      latitude: "21.03461",
      longitude: "82.2707",
      companyName: "Comman Pvt Ltd",
      companyEmail: "roman@abc.com",
      mobile: "9876543210"
    },
  ])
}
