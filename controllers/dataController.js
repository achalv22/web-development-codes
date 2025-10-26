// Dummy data
const dummyData = [
    { id: 1, name: 'Alice', department: 'IT' },
    { id: 2, name: 'Bob', department: 'HR' },
    { id: 3, name: 'Charlie', department: 'Finance' },
    { id: 4, name: 'David', department: 'Marketing' }
  ];
  
  // Controller function to fetch all data
  const getDummyData = (req, res) => {
    res.json(dummyData); // Sends all data without filters
  };
  
  module.exports = { getDummyData };
  