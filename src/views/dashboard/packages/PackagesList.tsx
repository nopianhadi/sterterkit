import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';

interface Package {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  features: string[];
  isActive: boolean;
}

const PackagesList: React.FC = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState<Package[]>([
    {
      id: 1,
      name: 'Basic Package',
      description: 'Perfect for small wedding events',
      basePrice: 50000,
      features: ['Professional Photography', '4 Hours Coverage', 'Digital Album'],
      isActive: true,
    },
    {
      id: 2,
      name: 'Premium Package',
      description: 'Comprehensive wedding coverage',
      basePrice: 100000,
      features: ['Professional Photography & Videography', '8 Hours Coverage', 'Digital Album', 'Drone Shots', 'Album Prints'],
      isActive: true,
    },
    {
      id: 3,
      name: 'Luxury Package',
      description: 'Complete wedding experience',
      basePrice: 150000,
      features: ['Professional Photography & Videography', 'Full Day Coverage', 'Digital Album', 'Drone Shots', 'Album Prints', 'Same Day Edit', 'Video Editing'],
      isActive: true,
    },
  ]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const handleAddPackage = () => {
    setSelectedPackage(null);
    setOpenDialog(true);
  };

  const handleEditPackage = (pkg: Package) => {
    setSelectedPackage(pkg);
    setOpenDialog(true);
  };

  const handleDeletePackage = (id: number) => {
    setPackages(packages.filter(p => p.id !== id));
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedPackage(null);
  };

  const handleSavePackage = () => {
    handleCloseDialog();
  };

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
            Packages
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Create and manage your service packages
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddPackage}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          Create Package
        </Button>
      </Box>

      <Grid container spacing={3}>
        {packages.map((pkg) => (
          <Grid item xs={12} sm={6} md={4} key={pkg.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                '&:hover': {
                  boxShadow: '0 8px 24px 0 rgba(0,0,0,0.12)',
                  transform: 'translateY(-4px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <CardHeader
                title={pkg.name}
                action={
                  <Box>
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleEditPackage(pkg)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDeletePackage(pkg.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                }
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography color="textSecondary" sx={{ mb: 2 }}>
                  {pkg.description}
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#667eea', mb: 1 }}>
                    ₹{pkg.basePrice.toLocaleString()}
                  </Typography>
                </Box>

                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Includes:
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {pkg.features.map((feature, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 4,
                          height: 4,
                          borderRadius: '50%',
                          background: '#667eea',
                        }}
                      />
                      <Typography variant="body2">{feature}</Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    label={pkg.isActive ? 'Active' : 'Inactive'}
                    color={pkg.isActive ? 'success' : 'default'}
                    size="small"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Package Form Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedPackage ? 'Edit Package' : 'Create New Package'}
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Package Name" defaultValue={selectedPackage?.name} sx={{ mb: 2 }} />
          <TextField fullWidth label="Description" defaultValue={selectedPackage?.description} multiline rows={2} sx={{ mb: 2 }} />
          <TextField fullWidth label="Base Price" defaultValue={selectedPackage?.basePrice} type="number" sx={{ mb: 2 }} />
          <TextField fullWidth label="Features (comma-separated)" defaultValue={selectedPackage?.features.join(', ')} multiline rows={3} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSavePackage} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PackagesList;
