# Sargam 2019 App Showcase Website

A responsive showcase website for the Sargam 2019 cultural festival mobile application, built for St. Joseph's College of Engineering and Technology (SJCET).

## 📱 About the App

Sargam 2019 was a mobile application that provided real-time scores and updates for SJCET's premier cultural festival. The app achieved #2 trending position on Google Play Store and served thousands of students during the 3-day event.

## 🎨 Design Features

- **Color Scheme**: Inspired by the original Sargam 2019 poster
  - Primary Orange: `#FF8C42`
  - Primary Pink: `#FF4081`
  - Dark Background: `#2C2C2C`
  - Gold Accent: `#D4AF37`

- **Modern Design Elements**:
  - Gradient backgrounds
  - Floating animations
  - Interactive cards
  - Smooth transitions
  - Responsive layout

## 🚀 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with CSS variables
- **Bootstrap 5**: Responsive grid system
- **JavaScript**: Interactive features and animations
- **Font Awesome**: Icons and graphics

## 📁 Project Structure

```
sargam-showcase/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── images/
│   │   └── screenshots/
│   └── fonts/
├── README.md
└── LICENSE
```

## 🛠️ Setup Instructions

1. **Clone or download** the project files
2. **Open** `index.html` in a web browser
3. **For development**: Use a local server for better performance
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```


## ⚡ Features

### Interactive Elements
- **Animated Counters**: Statistics animate when scrolled into view
- **Parallax Effects**: Floating elements move with scroll
- **Hover Animations**: Cards lift and glow on hover
- **Smooth Scrolling**: Seamless navigation between sections

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Tablet Friendly**: Great experience on tablets
- **Desktop Enhanced**: Full features on desktop

### Performance Optimized
- **Lazy Loading**: Images load when needed
- **Debounced Scroll**: Smooth scroll performance
- **Minimal Dependencies**: Fast loading times

## 🎯 Customization Guide

### Colors
Update CSS variables in `assets/css/style.css`:
```css
:root {
    --primary-orange: #FF8C42;
    --primary-pink: #FF4081;
    --dark-bg: #2C2C2C;
    --gold: #D4AF37;
    --text-light: #F5F5F5;
}
```

### Content
Update text content in `index.html`:
- Hero section title and description
- Feature cards content
- Statistics numbers
- Call-to-action buttons

### Links
Update button links in `assets/js/main.js`:
```javascript
function handlePlayStoreClick() {
    window.open('YOUR_PLAY_STORE_URL', '_blank');
}

function handleSourceCodeClick() {
    window.open('YOUR_GITHUB_URL', '_blank');
}
```

## 📱 Features Showcased

1. **Real-Time Updates**: Live scores and instant notifications
2. **Event Schedule**: Complete 3-day festival timeline
3. **Leaderboards**: Department rankings and analytics
5. **Department Tracking**: Team-specific views

## 🏆 App Achievements

- 🥈 #2 trending on Google Play Store
- 📱 1000+ active users during festival
- 📅 3 days of live coverage
- 🎭 40+ events tracked
- ⭐ High user engagement and satisfaction

## 🌟 Browser Compatibility

- ✅ Chrome 70+
- ✅ Firefox 65+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🔧 Development

### Adding New Sections
1. Add HTML structure in `index.html`
2. Add corresponding styles in `assets/css/style.css`
3. Add functionality in `assets/js/main.js`

### Performance Tips
- Optimize images before adding
- Use WebP format for better compression
- Minimize CSS and JavaScript for production
- Enable gzip compression on server

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📧 Contact

For questions or suggestions regarding this showcase website:

- **Developer**: Mihil Jose
- **Email**: mihiljose24@gmail.com
- **LinkedIn**: [linkedin.com/in/mihiljose](https://linkedin.com/in/mihiljose)

## 🙏 Acknowledgments

- **SJCET** for the amazing cultural festival
- **Sargam 2019 Team** for the incredible event
- **Bootstrap Team** for the responsive framework
- **Font Awesome** for the beautiful icons

---

Made with ❤️ for the Sargam 2019 community