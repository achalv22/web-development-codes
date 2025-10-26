let dummyData = [
  { id: 1, name: 'Achal', department: 'IT' },
  { id: 2, name: 'pari', department: 'HR' },
  { id: 3, name: 'Charlie', department: 'Finance' }
];

const getDummyData = (req, res) => {
  res.json(dummyData);
};

const addDummyData = (req, res) => {
  const { id, name, department } = req.body;
  if (!id || !name || !department) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  dummyData.push({ id, name, department });
  res.status(201).json({ message: 'Data added successfully', data: { id, name, department } });
};

module.exports = { getDummyData, addDummyData };
