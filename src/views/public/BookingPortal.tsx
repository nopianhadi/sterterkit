import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  AppBar,
  Toolbar,
  Chip,
  Alert,
} from '@mui/material';
import {
  Check as CheckIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  MapPin as LocationIcon,
} from '@mui/icons-material';

interface PackageData {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  features: string[];
}

interface VendorProfile {
  companyName: string;
  category: string;
  description: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  address: string;
}

const BookingPortal: React.FC = () => {
  // Mock data - will be fetched from API with vendor ID from query params
  const [vendorProfile] = useState<VendorProfile>({
    companyName: 'Premium Wedding Photography',
    category: 'Photography',
    description: 'Professional wedding photography services',
    phoneNumber: '+91 9876543210',
    whatsappNumber: '+91 9876543210',
    email: 'info@wedding-photo.com',
    address: 'Mumbai, Maharashtra',
  });

  const [packages] = useState<PackageData[]>([
    {
      id: 1,
      name: 'Basic Package',
      description: 'Perfect for small wedding events',
      basePrice: 50000,
      features: ['Professional Photography', '4 Hours Coverage', 'Digital Album'],
    },
    {
      id: 2,
      name: 'Premium Package',
      description: 'Comprehensive wedding coverage',
      basePrice: 100000,
      features: [
        'Professional Photography & Videography',
        '8 Hours Coverage',
        'Digital Album',
        'Drone Shots',
        'Album Prints',
      ],
    },
    {
      id: 3,
      name: 'Luxury Package',
      description: 'Complete wedding experience',
      basePrice: 150000,
      features: [
        'Professional Photography & Videography',
        'Full Day Coverage',
        'Digital Album',
        'Drone Shots',
        'Album Prints',
        'Same Day Edit',
      ],
    },
  ]);

  const [openBooking, setOpenBooking] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(null);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    weddingDate: '',
    message: '',
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleSelectPackage = (pkg: PackageData) => {
    setSelectedPackage(pkg);
    setOpenBooking(true);
  };

  const handleBookingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitBooking = () => {
    // API call will be made here
    setBookingSuccess(true);
    setTimeout(() => {
      setOpenBooking(false);
      setBookingSuccess(false);
      setBookingData({ name: '', email: '', phone: '', weddingDate: '', message: '' });
    }, 2000);
  };

  const handleCloseBooking = () => {
    setOpenBooking(false);
    setBookingSuccess(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#fafafa' }}>
      {/* Header */}
      <AppBar position="sticky" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {vendorProfile.companyName}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              {vendorProfile.category}
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 6,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
            {vendorProfile.companyName}
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            {vendorProfile.description}
          </Typography>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Vendor Info */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardHeader title="Contact Information" />
              <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon sx={{ color: '#667eea' }} />
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Phone
                    </Typography>
                    <Typography sx={{ fontWeight: 500 }}>
                      {vendorProfile.phoneNumber}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon sx={{ color: '#764ba2' }} />
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      WhatsApp
                    </Typography>
                    <Typography sx={{ fontWeight: 500 }}>
                      {vendorProfile.whatsappNumber}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <EmailIcon sx={{ color: '#667eea' }} />
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Email
                    </Typography>
                    <Typography sx={{ fontWeight: 500 }}>
                      {vendorProfile.email}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LocationIcon sx={{ color: '#764ba2' }} />
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Location
                    </Typography>
                    <Typography sx={{ fontWeight: 500 }}>
                      {vendorProfile.address}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardHeader title="About Us" />
              <CardContent>
                <Typography>
                  We specialize in capturing the most beautiful moments of your special day. With years of
                  experience and a passion for excellence, we deliver stunning results that you'll treasure
                  forever.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Packages */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
            Our Packages
          </Typography>

          <Grid container spacing={3}>
            {packages.map((pkg) => (
              <Grid item xs={12} sm={6} md={4} key={pkg.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                      boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
                      transform: 'translateY(-8px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <CardHeader title={pkg.name} />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography color="textSecondary" sx={{ mb: 2 }}>
                      {pkg.description}
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#667eea', mb: 1 }}>
                        ₹{pkg.basePrice.toLocaleString()}
                      </Typography>
                    </Box>

                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2 }}>
                      Includes:
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                      {pkg.features.map((feature, index) => (
                        <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CheckIcon sx={{ color: '#667eea', fontSize: 20 }} />
                          <Typography variant="body2">{feature}</Typography>
                        </Box>
                      ))}
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      }}
                      onClick={() => handleSelectPackage(pkg)}
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* Booking Dialog */}
      <Dialog open={openBooking} onClose={handleCloseBooking} maxWidth="sm" fullWidth>
        <DialogTitle>
          {bookingSuccess ? 'Booking Request Submitted!' : `Book ${selectedPackage?.name}`}
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {bookingSuccess ? (
            <Alert severity="success">
              Thank you! Your booking request has been submitted. The vendor will contact you soon to confirm the details.
            </Alert>
          ) : (
            <>
              {selectedPackage && (
                <Box sx={{ mb: 2, p: 2, backgroundColor: '#f5f5f5', borderRadius: 1 }}>
                  <Typography sx={{ fontWeight: 'bold' }}>{selectedPackage.name}</Typography>
                  <Typography color="textSecondary">₹{selectedPackage.basePrice.toLocaleString()}</Typography>
                </Box>
              )}
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={bookingData.name}
                onChange={handleBookingChange}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={bookingData.email}
                onChange={handleBookingChange}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                value={bookingData.phone}
                onChange={handleBookingChange}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Wedding Date"
                name="weddingDate"
                type="date"
                value={bookingData.weddingDate}
                onChange={handleBookingChange}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Message"
                name="message"
                multiline
                rows={3}
                value={bookingData.message}
                onChange={handleBookingChange}
                margin="normal"
              />
            </>
          )}
        </DialogContent>
        {!bookingSuccess && (
          <DialogActions>
            <Button onClick={handleCloseBooking}>Cancel</Button>
            <Button variant="contained" onClick={handleSubmitBooking}>
              Submit Booking
            </Button>
          </DialogActions>
        )}
      </Dialog>
    </Box>
  );
};

export default BookingPortal;
