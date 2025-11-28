'use client';

import { useState } from 'react';
import { useCurrentAccount } from '@mysten/dapp-kit';
import { Card, CardContent, CardHeader } from '@mui/material';
import { TextField, Button, FormControl, InputLabel, Select, MenuItem, Chip, Box, Typography, Alert } from '@mui/material';
import { CloudUpload, Apps, Person } from '@mui/icons-material';
import { RegisterDappForm } from '@/types';

export default function DeveloperDashboard() {
  const account = useCurrentAccount();
  const connected = !!account;
  const [formData, setFormData] = useState<RegisterDappForm>({
    name: '',
    tagline: '',
    description: '',
    website_url: '',
    app_url: '',
    logo_url: '',
    banner_url: '',
    screenshot_urls: [],
    twitter: '',
    discord: '',
    telegram: '',
    github: '',
    docs_url: '',
    category: 0,
    tags: [],
    launch_date: Date.now(),
    is_sui_native: true,
    audit_url: '',
  });
  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const categories = [
    { value: 0, label: 'DeFi' },
    { value: 1, label: 'NFT' },
    { value: 2, label: 'Gaming' },
    { value: 3, label: 'Social DAO' },
    { value: 4, label: 'Dev Tools' },
    { value: 5, label: 'Bridge' },
    { value: 6, label: 'Analytics' },
    { value: 7, label: 'Other' },
  ];

  const handleInputChange = (field: keyof RegisterDappForm, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!connected || !account) {
      setSubmitMessage('Please connect your wallet first');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      // Here you would call the Sui contract function to register the dApp
      // For now, we'll just simulate the submission
      await new Promise(resolve => setTimeout(resolve, 2000));

      setSubmitMessage('dApp registered successfully! It will appear in the directory once approved.');
      // Reset form
      setFormData({
        name: '',
        tagline: '',
        description: '',
        website_url: '',
        app_url: '',
        logo_url: '',
        banner_url: '',
        screenshot_urls: [],
        twitter: '',
        discord: '',
        telegram: '',
        github: '',
        docs_url: '',
        category: 0,
        tags: [],
        launch_date: Date.now(),
        is_sui_native: true,
        audit_url: '',
      });
    } catch (error) {
      setSubmitMessage('Failed to register dApp. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!connected) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Card sx={{ maxWidth: 400, width: '100%', mx: 2 }}>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Person sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Developer Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Connect your wallet to register and manage your dApps
            </Typography>
            <Button variant="contained" size="large">
              Connect Wallet
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'white' }}>
            Developer Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.300' }}>
            Register your dApp to the Sui dApp Directory
          </Typography>
        </div>

        {submitMessage && (
          <Alert severity={submitMessage.includes('successfully') ? 'success' : 'error'} sx={{ mb: 4 }}>
            {submitMessage}
          </Alert>
        )}

        <Card>
          <CardHeader>
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Apps />
              Register New dApp
            </Typography>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  fullWidth
                  label="dApp Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
                <TextField
                  fullWidth
                  label="Tagline"
                  value={formData.tagline}
                  onChange={(e) => handleInputChange('tagline', e.target.value)}
                  helperText="Short description (max 100 characters)"
                  required
                />
              </div>

              <TextField
                fullWidth
                label="Description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                multiline
                rows={4}
                helperText="Detailed description of your dApp"
                required
              />

              {/* URLs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  fullWidth
                  label="Website URL"
                  type="url"
                  value={formData.website_url}
                  onChange={(e) => handleInputChange('website_url', e.target.value)}
                  required
                />
                <TextField
                  fullWidth
                  label="dApp URL"
                  type="url"
                  value={formData.app_url}
                  onChange={(e) => handleInputChange('app_url', e.target.value)}
                  helperText="Direct link to your dApp"
                  required
                />
              </div>

              {/* Media URLs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <TextField
                  fullWidth
                  label="Logo URL"
                  type="url"
                  value={formData.logo_url}
                  onChange={(e) => handleInputChange('logo_url', e.target.value)}
                  helperText="Square logo image"
                />
                <TextField
                  fullWidth
                  label="Banner URL"
                  type="url"
                  value={formData.banner_url}
                  onChange={(e) => handleInputChange('banner_url', e.target.value)}
                  helperText="Banner image"
                />
                <TextField
                  fullWidth
                  label="Audit URL"
                  type="url"
                  value={formData.audit_url}
                  onChange={(e) => handleInputChange('audit_url', e.target.value)}
                  helperText="Security audit report"
                />
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <TextField
                  fullWidth
                  label="Twitter"
                  value={formData.twitter}
                  onChange={(e) => handleInputChange('twitter', e.target.value)}
                  placeholder="@username"
                />
                <TextField
                  fullWidth
                  label="Discord"
                  value={formData.discord}
                  onChange={(e) => handleInputChange('discord', e.target.value)}
                  placeholder="https://discord.gg/..."
                />
                <TextField
                  fullWidth
                  label="Telegram"
                  value={formData.telegram}
                  onChange={(e) => handleInputChange('telegram', e.target.value)}
                  placeholder="@channel"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  fullWidth
                  label="GitHub"
                  type="url"
                  value={formData.github}
                  onChange={(e) => handleInputChange('github', e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Documentation URL"
                  type="url"
                  value={formData.docs_url}
                  onChange={(e) => handleInputChange('docs_url', e.target.value)}
                />
              </div>

              {/* Category and Tags */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormControl fullWidth>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={formData.category}
                    label="Category"
                    onChange={(e) => handleInputChange('category', e.target.value)}
                  >
                    {categories.map((category) => (
                      <MenuItem key={category.value} value={category.value}>
                        {category.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <div>
                  <TextField
                    fullWidth
                    label="Add Tag"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                    helperText="Press Enter to add tag"
                  />
                </div>
              </div>

              {/* Tags Display */}
              {formData.tags.length > 0 && (
                <Box>
                  <Typography variant="body2" sx={{ mb: 1 }}>Tags:</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {formData.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        onDelete={() => handleRemoveTag(tag)}
                        size="small"
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {/* Additional Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextField
                  fullWidth
                  label="Launch Date"
                  type="date"
                  value={new Date(formData.launch_date).toISOString().split('T')[0]}
                  onChange={(e) => handleInputChange('launch_date', new Date(e.target.value).getTime())}
                  InputLabelProps={{ shrink: true }}
                />
                <FormControl fullWidth>
                  <InputLabel>Sui Native</InputLabel>
                  <Select
                    value={formData.is_sui_native}
                    label="Sui Native"
                    onChange={(e) => handleInputChange('is_sui_native', e.target.value === 'true')}
                  >
                    <MenuItem value={true}>Yes - Built exclusively on Sui</MenuItem>
                    <MenuItem value={false}>No - Multi-chain or other blockchain</MenuItem>
                  </Select>
                </FormControl>
              </div>

              {/* Submit Button */}
              <Box sx={{ pt: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={isSubmitting}
                  startIcon={<CloudUpload />}
                  sx={{ minWidth: 200 }}
                >
                  {isSubmitting ? 'Registering...' : 'Register dApp'}
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}