import jsPDF from 'jspdf';

export const generateBrochure = () => {
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (2 * margin);

  const primaryColor = [40, 167, 69];
  const secondaryColor = [52, 199, 89];
  const accentColor = [255, 107, 53];
  const darkGray = [45, 55, 72];
  const lightGray = [243, 244, 246];

  const addColoredBox = (x, y, w, h, color, opacity = 1) => {
    doc.setFillColor(...color);
    doc.setGlobalAlpha(opacity);
    doc.rect(x, y, w, h, 'F');
    doc.setGlobalAlpha(1);
  };

  addColoredBox(0, 0, pageWidth, 80, primaryColor);
  
  doc.setFontSize(60);
  doc.text('🌾', pageWidth / 2, 40, { align: 'center' });

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(32);
  doc.setFont('helvetica', 'bold');
  doc.text('Sri L & P', pageWidth / 2, 95, { align: 'center' });
  
  doc.setFontSize(16);
  doc.setFont('helvetica', 'normal');
  doc.text('Food Exports & Imports', pageWidth / 2, 105, { align: 'center' });

  doc.setFontSize(14);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(...darkGray);
  doc.text('Connecting Farms to Global Markets', pageWidth / 2, 125, { align: 'center' });

  doc.setDrawColor(...secondaryColor);
  doc.setLineWidth(2);
  doc.line(margin, 135, pageWidth - margin, 135);

  const boxY = 145;
  const boxHeight = 35;
  const boxWidth = (contentWidth - 10) / 2;

  addColoredBox(margin, boxY, boxWidth, boxHeight, lightGray);
  doc.setTextColor(...primaryColor);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text('12+', margin + boxWidth / 2, boxY + 15, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...darkGray);
  doc.text('Premium Products', margin + boxWidth / 2, boxY + 25, { align: 'center' });

  addColoredBox(margin + boxWidth + 10, boxY, boxWidth, boxHeight, lightGray);
  doc.setTextColor(...primaryColor);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text('100%', margin + boxWidth + 10 + boxWidth / 2, boxY + 15, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...darkGray);
  doc.text('Quality Assured', margin + boxWidth + 10 + boxWidth / 2, boxY + 25, { align: 'center' });

  let yPos = 195;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...primaryColor);
  doc.text('About Us', margin, yPos);
  
  yPos += 10;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...darkGray);
  const aboutText = 'Sri L & P Food Exports and Imports is your trusted partner in premium agricultural products. We specialize in sourcing and exporting high-quality fruits, pulses, nuts, seeds, spices, and traditional products from India to global markets. Our commitment to quality, sustainability, and customer satisfaction sets us apart.';
  const aboutLines = doc.splitTextToSize(aboutText, contentWidth);
  doc.text(aboutLines, margin, yPos);

  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('© 2026 Sri L & P Food Exports & Imports. All rights reserved.', pageWidth / 2, pageHeight - 10, { align: 'center' });

  doc.addPage();
  
  addColoredBox(0, 0, pageWidth, 30, primaryColor);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Our Product Categories', pageWidth / 2, 20, { align: 'center' });

  yPos = 45;

  const categories = [
    {
      icon: '🍎',
      name: 'Fruits',
      products: 'Banana, Mosambi (Sweet Lime)',
      description: 'Fresh, naturally ripened fruits rich in vitamins and minerals. Sourced directly from premium farms.'
    },
    {
      icon: '🫘',
      name: 'Pulses',
      products: 'Peanuts, Bengal Gram, Toor Dal',
      description: 'Premium quality pulses with excellent protein content and nutritional value for global markets.'
    },
    {
      icon: '🌰',
      name: 'Seeds & Nuts',
      products: 'Cashew, Makhana, Mustard Seeds',
      description: 'Premium seeds and nuts with rich nutrients and healthy fats, carefully processed and packaged.'
    },
    {
      icon: '🌶️',
      name: 'Spices',
      products: 'Red Chilli, Tamarind',
      description: 'Premium aromatic spices with authentic flavor, carefully selected to maintain potency and quality.'
    },
    {
      icon: '🍯',
      name: 'Others',
      products: 'Jaggery, Jaggery Powder',
      description: 'Pure, unrefined traditional products made with authentic methods and no additives.'
    }
  ];

  categories.forEach((category, index) => {
    if (yPos > 250) {
      doc.addPage();
      addColoredBox(0, 0, pageWidth, 30, primaryColor);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(255, 255, 255);
      doc.text('Our Product Categories (Continued)', pageWidth / 2, 20, { align: 'center' });
      yPos = 45;
    }

    addColoredBox(margin, yPos - 5, contentWidth, 40, lightGray, 0.5);
    
    doc.setFontSize(24);
    doc.text(category.icon, margin + 5, yPos + 8);

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text(category.name, margin + 20, yPos + 2);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...accentColor);
    doc.text('Products: ', margin + 20, yPos + 10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...darkGray);
    doc.text(category.products, margin + 38, yPos + 10);

    doc.setFontSize(9);
    const descLines = doc.splitTextToSize(category.description, contentWidth - 25);
    doc.text(descLines, margin + 20, yPos + 17);

    yPos += 48;
  });

  doc.addPage();
  
  addColoredBox(0, 0, pageWidth, 30, primaryColor);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Why Choose Sri L & P?', pageWidth / 2, 20, { align: 'center' });

  yPos = 45;

  const benefits = [
    { icon: '✓', title: 'Premium Quality', text: 'All products undergo strict quality testing and certification' },
    { icon: '✓', title: 'Direct Sourcing', text: 'We work directly with farmers ensuring freshness and fair pricing' },
    { icon: '✓', title: 'Global Standards', text: 'Export-ready packaging meeting international quality standards' },
    { icon: '✓', title: 'Reliable Supply', text: 'Consistent supply chain ensuring timely delivery worldwide' },
    { icon: '✓', title: 'Competitive Pricing', text: 'Best market rates with no compromise on quality' },
    { icon: '✓', title: 'Customer Support', text: '24/7 support for all your queries and requirements' }
  ];

  benefits.forEach((benefit, index) => {
    if (index % 2 === 0 && index > 0) {
      yPos += 12;
    }

    doc.setFontSize(12);
    doc.setTextColor(...secondaryColor);
    doc.text(benefit.icon, margin, yPos);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text(benefit.title, margin + 8, yPos);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...darkGray);
    const textLines = doc.splitTextToSize(benefit.text, contentWidth - 10);
    doc.text(textLines, margin + 8, yPos + 5);

    yPos += 18;
  });

  yPos += 10;
  addColoredBox(margin, yPos, contentWidth, 60, secondaryColor, 0.1);
  
  yPos += 8;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...primaryColor);
  doc.text('Get In Touch', pageWidth / 2, yPos, { align: 'center' });

  yPos += 12;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...darkGray);
  
  const contactInfo = [
    '📱 Phone: +91 99668 57848',
    '📧 Email: contact@srilpfoods.com',
    '🌐 Website: www.srilpfoods.com',
    '📍 Location: India'
  ];

  contactInfo.forEach((info) => {
    doc.text(info, pageWidth / 2, yPos, { align: 'center' });
    yPos += 8;
  });

  yPos += 5;
  addColoredBox(margin + 20, yPos, contentWidth - 40, 15, accentColor);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('Contact us today for premium quality products!', pageWidth / 2, yPos + 10, { align: 'center' });

  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('© 2026 Sri L & P Food Exports & Imports. All rights reserved.', pageWidth / 2, pageHeight - 10, { align: 'center' });

  doc.save('Sri-LP-Foods-Brochure.pdf');
};
