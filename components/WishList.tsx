'use client'

import { useState } from 'react'
import { ChevronDown, Package, Heart, Stethoscope, Pill } from 'lucide-react'
import { cn } from '@/lib/utils'

const wishListCategories = [
  {
    id: 'medical-supplies',
    title: 'Medical Supplies',
    icon: Stethoscope,
    description: 'Essential medical equipment and supplies for patient care',
    items: [
      'Disposable gloves (all sizes)',
      'Face masks and N95 respirators',
      'Blood pressure cuffs',
      'Stethoscopes',
      'Digital thermometers',
      'Pulse oximeters',
      'Bandages and gauze',
      'Medical tape',
      'Alcohol prep pads',
      'Syringes and needles (sterile)',
      'Examination table paper',
      'Hand sanitizer',
      'Digital scales',
      'Basic wound care supplies'
    ],
    priority: 'high'
  },
  {
    id: 'dental-supplies',
    title: 'Dental Supplies',
    icon: Heart,
    description: 'Dental care equipment and materials',
    items: [
      'Disposable dental bibs',
      'Dental floss',
      'Toothbrushes (adult and pediatric)',
      'Toothpaste (fluoride)',
      'Dental mirrors',
      'Dental picks',
      'Mouth rinse',
      'Dental impression materials',
      'Local anesthetic',
      'Dental x-ray film',
      'Dental gloves',
      'Face shields',
    ],
    priority: 'high'
  },
  {
    id: 'office-supplies',
    title: 'Office & Administrative',
    icon: Package,
    description: 'Office supplies and administrative materials',
    items: [
      'Copy paper',
      'Pens and pencils',
      'File folders',
      'Clipboards',
      'Printer ink cartridges',
      'Sticky notes',
      'Envelopes',
      'Stamps',
      'Binders',
      'Paper clips',
      'Staples',
      'Calendars',
      'Patient intake forms',
      'Medical chart folders'
    ],
    priority: 'medium'
  },
  {
    id: 'facility-needs',
    title: 'Facility & Maintenance',
    icon: Package,
    description: 'Cleaning supplies and facility maintenance items',
    items: [
      'Disinfectant wipes',
      'All-purpose cleaner',
      'Paper towels',
      'Toilet paper',
      'Trash bags',
      'Laundry detergent',
      'Light bulbs (LED)',
      'Batteries (AA, AAA)',
      'Extension cords',
      'Basic tools',
      'Air fresheners',
      'Vacuum bags',
      'Hand soap dispensers',
      'Tissues'
    ],
    priority: 'medium'
  }
  ,
  {
    id: 'projects-renovations',
    title: 'Projects & Renovations',
    icon: Package,
    description: 'High‑impact tasks donors or groups can sponsor or provide manpower for',
    items: [
      'Clinic space painting and drywall touch‑ups',
      'Cabinet and shelving installation',
      'Exam room setup (beds, lighting, privacy curtains)',
      'Network and workstation setup (EMR‑ready)',
      'Waiting area seating and check‑in desk buildout',
      'Deep clean and floor waxing prior to opening'
    ],
    priority: 'high'
  }
]

export default function WishList() {
  const [openCategories, setOpenCategories] = useState<string[]>(['medical-supplies'])

  const toggleCategory = (categoryId: string) => {
    setOpenCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600'
      case 'medium':
        return 'text-yellow-600'
      case 'low':
        return 'text-green-600'
      default:
        return 'text-gray-600'
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'medium':
        return 'bg-gray-200 text-gray-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-4">
      <div className="mb-8">
        <h3 className="heading-md text-gray-900 mb-2">
          In-Kind Donation Wish List
        </h3>
        <p className="text-gray-600">
          Help us by donating these essential items. All donations are tax-deductible.
        </p>
      </div>

      {wishListCategories.map((category) => {
        const isOpen = openCategories.includes(category.id)
        const Icon = category.icon

        return (
          <div
            key={category.id}
            className="border border-gray-200 rounded-2xl overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleCategory(category.id)}
              className="w-full px-5 py-4 text-left sm:px-6 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-inset transition-colors"
            >
              <span className="flex items-start gap-4">
                <Icon className="mt-0.5 h-6 w-6 flex-shrink-0 text-orange-600" strokeWidth={1.5} aria-hidden="true" />
                <span className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-6">
                  <span className="block">
                    <span className="block text-lg font-semibold leading-snug text-gray-900">{category.title}</span>
                    <span className="mt-0.5 block text-sm text-gray-600">{category.description}</span>
                  </span>
                  <span className={cn('mt-2 inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold sm:mt-0', getPriorityBadge(category.priority))}>
                    {category.priority === 'high' ? 'High' : category.priority === 'medium' ? 'Medium' : 'Low'} priority
                  </span>
                </span>
                <ChevronDown className={cn('mt-0.5 h-5 w-5 flex-shrink-0 text-gray-500 transition-transform', isOpen && 'rotate-180')} aria-hidden="true" />
              </span>
            </button>

            {isOpen && (
              <div className="px-5 py-5 sm:px-6 bg-gray-50 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {category.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 text-sm text-gray-700"
                    >
                      <span className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <strong>How to donate:</strong> Please contact us at{' '}
                    <a 
                      href="mailto:restoringhopeclinic@gmail.com"
                      className="text-brand-primary hover:underline"
                    >
                      restoringhopeclinic@gmail.com
                    </a>{' '}
                    to arrange drop-off or pickup.
                  </p>
                </div>
              </div>
            )}
          </div>
        )
      })}

      <div className="border-t border-gray-300 pt-8 !mt-12">
        <h4 className="heading-md text-gray-900">Thank you for your generosity</h4>
        <p className="mt-3 max-w-2xl text-gray-600">
          Your in-kind donations help us reduce operating costs and provide more resources directly to patient care.
          Every item makes a difference.
        </p>
        <a href="mailto:restoringhopeclinic@gmail.com" className="btn-primary mt-6">
          Contact the donations team
        </a>
      </div>
    </div>
  )
}
