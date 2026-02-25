import React, { useState } from 'react';
import {
  Box,
  Card,
  CardHeader,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Chip,
  Typography,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Eye as ViewIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';

interface Client {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  status: string;
  weddingDate?: string;
  budget?: string;
  progress: number;
}

const ClientsList: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [clients, setClients] = useState<Client[]>([
    {
      id: 1,
      name: 'Priya & Arjun',
      email: 'priya@example.com',
      phoneNumber: '+91 9876543210',
      status: 'active',
      weddingDate: '2024-04-15',
      budget: '₹1,50,000',
      progress: 75,
    },
    {
      id: 2,
      name: 'Neha & Rohan',
      email: 'neha@example.com',
      phoneNumber: '+91 9876543211',
      status: 'lead',
      weddingDate: '2024-05-20',
      budget: '₹2,00,000',
      progress: 20,
    },
    {
      id: 3,
      name: 'Isha & Vivek',
      email: 'isha@example.com',
      phoneNumber: '+91 9876543212',
      status: 'active',
      weddingDate: '2024-03-10',
      budget: '₹1,80,000',
      progress: 90,
    },
  ]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const handleAddClient = () => {
    setSelectedClient(null);
    setOpenDialog(true);
  };

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setOpenDialog(true);
  };

  const handleDeleteClient = (id: number) => {
    setClients(clients.filter(c => c.id !== id));
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedClient(null);
  };

  const handleSaveClient = () => {
    // API call will be added in Phase 4
    handleCloseDialog();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'lead':
        return 'warning';
      case 'completed':
        return 'info';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            Clients
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Manage your wedding clients and track their progress
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddClient}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          Add Client
        </Button>
      </Box>

      <Card>
        <CardContent sx={{ pb: 0 }}>
          <TextField
            fullWidth
            placeholder="Search clients by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
        </CardContent>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold' }}>Client Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Phone</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Wedding Date</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Progress</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }} align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id} hover>
                  <TableCell sx={{ fontWeight: 500 }}>{client.name}</TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>{client.phoneNumber}</TableCell>
                  <TableCell>
                    <Chip
                      label={client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                      color={getStatusColor(client.status) as any}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    {client.weddingDate
                      ? new Date(client.weddingDate).toLocaleDateString()
                      : '-'}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 50,
                          height: 4,
                          background: '#e0e0e0',
                          borderRadius: 2,
                        }}
                      >
                        <Box
                          sx={{
                            width: `${client.progress}%`,
                            height: '100%',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            borderRadius: 2,
                          }}
                        />
                      </Box>
                      <Typography variant="caption">{client.progress}%</Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleEditClient(client)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDeleteClient(client.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Client Form Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedClient ? 'Edit Client' : 'Add New Client'}
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth label="Client Name" defaultValue={selectedClient?.name} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Email" defaultValue={selectedClient?.email} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Phone Number" defaultValue={selectedClient?.phoneNumber} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Wedding Date" type="date" defaultValue={selectedClient?.weddingDate} InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Budget" defaultValue={selectedClient?.budget} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSaveClient} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ClientsList;
