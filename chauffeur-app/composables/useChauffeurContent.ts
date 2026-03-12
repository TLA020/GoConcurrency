import type { Service, Vehicle, Chauffeur, Testimonial, FAQ, Route } from '~/types'
import servicesData from '~/content/services.json'
import fleetData from '~/content/fleet.json'
import chauffeursData from '~/content/chauffeurs.json'
import testimonialsData from '~/content/testimonials.json'
import faqsData from '~/content/faqs.json'
import routesData from '~/content/routes.json'

export function useChauffeurContent() {
  const getServices = (): Service[] => servicesData as Service[]

  const getServiceBySlug = (slug: string): Service | undefined =>
    (servicesData as Service[]).find((s) => s.slug === slug)

  const getFleet = (): Vehicle[] => fleetData as Vehicle[]

  const getVehicleById = (id: string): Vehicle | undefined =>
    (fleetData as Vehicle[]).find((v) => v.id === id)

  const getChauffeurs = (): Chauffeur[] => chauffeursData as Chauffeur[]

  const getTestimonials = (): Testimonial[] => testimonialsData as Testimonial[]

  const getFaqs = (): FAQ[] => faqsData as FAQ[]

  const getFaqsByCategory = (category: FAQ['category']): FAQ[] =>
    (faqsData as FAQ[]).filter((f) => f.category === category)

  const getRoutes = (): Route[] => routesData as Route[]

  const getRouteBySlug = (slug: string): Route | undefined =>
    (routesData as Route[]).find((r) => r.slug === slug)

  const getAverageRating = (): number => {
    const testimonials = testimonialsData as Testimonial[]
    if (!testimonials.length) return 0
    return testimonials.reduce((acc, t) => acc + t.rating, 0) / testimonials.length
  }

  return {
    getServices,
    getServiceBySlug,
    getFleet,
    getVehicleById,
    getChauffeurs,
    getTestimonials,
    getFaqs,
    getFaqsByCategory,
    getRoutes,
    getRouteBySlug,
    getAverageRating,
  }
}
