import { groupHours } from '../openingHours';
import { apiOrigin } from '../apiOrigin';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const appointmentApi = createApi({
  reducerPath: 'appointments',
  baseQuery: fetchBaseQuery({ baseUrl: apiOrigin + '/api/' }),
  tagTypes: ['Schedule'],
  endpoints: builder => ({
    treatments: builder.query({
      query: () => 'treatments/',
      transformResponse: list => list.map(item => [item.id, item.name, item.duration_minutes, item.description]),
    }),
    hours: builder.query({
      query: () => 'opening-hours/',
      transformResponse: groupHours,
    }),
    busy: builder.query({
      query: week => ({ url: 'appointments/busy', params: { week } }),
      providesTags: ['Schedule'],
    }),
    requestAppointment: builder.mutation({
      query: body => ({ url: 'appointments', method: 'POST', body, responseHandler: 'text' }),
      invalidatesTags: ['Schedule'],
    }),
  }),
});

export const { useTreatmentsQuery, useHoursQuery, useBusyQuery, useRequestAppointmentMutation } = appointmentApi;
