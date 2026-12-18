// Single source of truth for personal contact details.
// Edit these three values and the whole site updates.
export const profile = {
  name: 'Omar Mostafa Zaki',
  role: 'Software Engineer | Full Stack .NET Developer | IT & Systems',
  city: 'Alexandria',
  country: 'Egypt',
  phoneDisplay: '0120 294 9266',
  phoneIntl: '+20 120 294 9266',
  phoneHref: '+201202949266',
  email: 'Zakiomar352@gmail.com',
  location: 'Alexandria, Egypt',
}

export const contactLinks = {
  phone: { display: profile.phoneDisplay, href: `tel:${profile.phoneHref}` },
  email: { display: profile.email, href: `mailto:${profile.email}` },
}
