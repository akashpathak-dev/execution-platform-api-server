// User Controller - Handles user management (clients and traders)

// Static data
const clients = [
  {
    id: 1,
    broker_client_code: 'CLIENT001',
    name: 'Client One',
    email: 'client1@example.com',
    phone: '1234567890',
    status: 'ACTIVE',
  },
  {
    id: 2,
    broker_client_code: 'CLIENT002',
    name: 'Client Two',
    email: 'client2@example.com',
    phone: '0987654321',
    status: 'ACTIVE',
  },
];

const traders = [
  {
    id: 1,
    username: 'trader1',
    name: 'Trader One',
    email: 'trader1@example.com',
    phone: '1111111111',
    role: 'TRADER',
    status: 'ACTIVE',
  },
  {
    id: 2,
    username: 'trader2',
    name: 'Trader Two',
    email: 'trader2@example.com',
    phone: '2222222222',
    role: 'TRADER',
    status: 'ACTIVE',
  },
];

// Client Controllers
const getClients = (req, res) => {
  res.json(clients);
};

const createClient = (req, res) => {
  const newClient = {
    id: 3,
    broker_client_code: 'CLIENT003',
    name: 'New Client',
    email: 'newclient@example.com',
    phone: '1111111111',
    status: 'ACTIVE',
  };
  res.json(newClient);
};

const updateClient = (req, res) => {
  const clientId = parseInt(req.params.id);
  res.json({
    id: clientId,
    broker_client_code: 'CLIENT001',
    name: 'Updated Client',
    email: 'updated@example.com',
    phone: '1234567890',
    status: 'ACTIVE',
  });
};

const deleteClient = (req, res) => {
  res.json({
    message: 'Client deleted successfully',
  });
};

// Trader Controllers
const getTraders = (req, res) => {
  res.json(traders);
};

const createTrader = (req, res) => {
  const newTrader = {
    id: 3,
    username: 'trader3',
    name: 'New Trader',
    email: 'newtrader@example.com',
    phone: '3333333333',
    role: 'TRADER',
    status: 'ACTIVE',
  };
  res.json(newTrader);
};

const updateTrader = (req, res) => {
  const traderId = parseInt(req.params.id);
  res.json({
    id: traderId,
    username: 'trader1',
    name: 'Updated Trader',
    email: 'updated@example.com',
    phone: '1111111111',
    role: 'TRADER',
    status: 'ACTIVE',
  });
};

const deleteTrader = (req, res) => {
  res.json({
    message: 'Trader deleted successfully',
  });
};

module.exports = {
  getClients,
  createClient,
  updateClient,
  deleteClient,
  getTraders,
  createTrader,
  updateTrader,
  deleteTrader,
};

