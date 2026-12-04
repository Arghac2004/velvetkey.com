import { z } from 'zod';

export const createPropertySchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters long'),
  description: z.string().min(20, 'Description must be at least 20 characters long'),
  propertyType: z.enum(['Villa', 'Hotel', 'Apartment', 'Cabin', 'Resort', 'Mansion'], {
    errorMap: () => ({ message: 'Please select a valid property type' }),
  }),
  country: z.string().min(2, 'Country is required'),
  state: z.string().min(2, 'State is required'),
  city: z.string().min(2, 'City is required'),
  address: z.string().min(5, 'Full street address is required'),
  pricePerNight: z.coerce.number().positive('Price per night must be greater than 0'),
  cleaningFee: z.coerce.number().min(0, 'Cleaning fee cannot be negative').default(0),
  bedrooms: z.coerce.number().int().min(1, 'At least 1 bedroom is required'),
  bathrooms: z.coerce.number().int().min(1, 'At least 1 attached bathroom is required '),
  maxGuests: z.coerce.number().int().min(1, 'Max guests must be at least 1'),
  amenities: z.union([z.array(z.string()), z.string()]).optional(),
});
