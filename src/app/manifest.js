// Web app manifest: lets phones show the site's name and icon when it is added to the home screen.
export default function manifest() {
  return {
    name: 'Sunita Agri Exports Pvt. Ltd.',
    short_name: 'Sunita Exports',
    description: 'Indian spices, rice, pulses and FMCG groceries exported from Mumbai to 40+ countries.',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [{ src: '/images/logo-mark.png', sizes: '512x512', type: 'image/png' }],
  };
}
