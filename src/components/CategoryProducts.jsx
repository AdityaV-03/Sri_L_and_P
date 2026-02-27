import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./Products.css";
import bananaIcon from "../assets/bananas.jpg";
import fruitsIcon from "../assets/fruits.jpg";
import pulsesIcon from "../assets/pulses.jpg";
import seedsIcon from "../assets/seeds.jpg";
import spicesIcon from "../assets/spices.jpg";
import mosambiIcon from "../assets/mosambi.jpg";
import peanutIcon from "../assets/peanut.jpg";
import bengalgramIcon from "../assets/bengalgram.jpg";
import toordalIcon from "../assets/toordal.jpg";
import cashewIcon from "../assets/cashew.jpg";
import makhanaIcon from "../assets/makhana.jpg";
import redchilliIcon from "../assets/redchilli.jpg";
import tamarindIcon from "../assets/tamarind.jpg";
import BasmatiIcon from "../assets/Basmati.jpg";
import NonbasmatiIcon from "../assets/Nonbasmati.jpg";
import jaggeryIcon from "../assets/jaggery.png";
import mustardIcon from "../assets/mustard.jpg";

const CategoryProducts = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const getProductImage = (productName, category) => {
    // Return actual images for products, fallback to category image
    const imageMap = {
      Banana: bananaIcon,
      Mosambi: mosambiIcon,
      Peanut: peanutIcon,
      "Bengal Gram (Chickpeas)": bengalgramIcon,
      "Toor Dal (Red Gram)": toordalIcon,
      Cashew: cashewIcon,
      "Makhana (Phool Makhana)": makhanaIcon,
      "Mustard Seeds": mustardIcon,
      "Red Chilli": redchilliIcon,
      Tamarind: tamarindIcon,
      "Basmati Rice": BasmatiIcon,
      "Non Basmati Rice": NonbasmatiIcon,
      Jaggery: jaggeryIcon,
      "Jaggery Powder": seedsIcon,
    };

    return (
      imageMap[productName] ||
      (category === "fruits"
        ? fruitsIcon
        : category === "pulses"
          ? pulsesIcon
          : category === "seeds-nuts"
            ? seedsIcon
            : category === "spices"
              ? spicesIcon
              : fruitsIcon)
    );
  };

  const products = [
    {
      name: "Banana",
      description:
        "L&P Food Exports and Imports supplies high-quality fresh Cavendish (Grand Naine – G9) bananas sourced from trusted farms in India. Our bananas are carefully graded, hygienically packed, and shipped under controlled temperature conditions to ensure freshness and long shelf life. We ensure consistent quality, uniform size, and compliance with international export standards. Our bananas are known for: ⦁	Uniform size ⦁	Natural sweetness ⦁	Long shelf life ⦁	Export-grade packaging ⦁	Consistent quality supply Packing: 13 kg Net Weight per carton/Customized as per requirements Grade	Premium / A Grade Length	10”+ Caliber	40-50 MM 4-6 Hands per Carton",
      benefits:
        "Rich in potassium, vitamin B6, and fiber. Great for energy and digestive health.",
      category: "fruits",
    },
    {
      name: "Mosambi",
      description:
        "Sweet lime (Mosambi) known for its refreshing taste and high vitamin C content. Our Fresh Mosambi (Sweet Lime) is sourced directly from fertile citrus-growing regions of Indian farms —known for rich soil and excellent fruit quality. Handpicked at optimum maturity, our Mosambi (Sweet Lime) delivers refreshing sweetness, high juice content, and a mild citrus aroma that’s perfect for fresh consumption and juicing. Mosambi (Sweet Lime) is widely demanded in international markets for its natural sweetness, low acidity, and health benefits. ⦁	Botanical Name: Citrus limetta ⦁	Fruit Size / Avg. Weight: ~120–250 g per fruit (grading available) ⦁	Color: Green turning light yellow ⦁	Flavor: Mild sweet & low acidic ⦁	Nutrition: Rich in Vitamin C and antioxidants. Packing standards: 4 kg / 8 kg / 10 kg/ Customized packing as per requirements",
      benefits:
        "Excellent source of vitamin C, antioxidants, and natural energy. Boosts immunity.",
      category: "fruits",
    },
    {
      name: "Peanut",
      description:
        "L&P Food Exports and Imports supplies high-quality Indian peanuts sourced from trusted farms and processed under hygienic conditions. Our peanuts are carefully cleaned, graded, and packed to meet international food safety and export standards.Indian peanuts are globally  known for their natural taste, bold size— widely used for roasting, peanut butter, and snack processing. Available Varieties ⦁	Bold Peanuts – Large kernel size, preferred for roasting & snacks ⦁	Java Peanuts – Small size, reddish skin, suitable for confectionery ⦁	Split Peanuts – Processed grade for snack & food industry Grade: 38/42, 40/50, 50/60, 60/70, 70/80 (counts per ounce) Moisture: 7% – 8% Max Packing standard ⦁	0.5kg to 5kg PP bags (Based on requirements) ⦁	Private labeling & custom branding available",
      benefits:
        "High in protein, healthy fats, and minerals. Great for heart health.",
      category: "pulses",
    },
    {
      name: "Bengal Gram (Chickpeas)",
      description:
        "L&P Food Exports and Imports supplies high-quality Bengal Gram (Chickpeas) sourced directly from major pulse-producing regions of Andhra Pradesh, India. Known for uniform grain size, rich protein content, and superior taste, our Bengal Gram meets international export standards. Moisture: Max 10% – 12% Size: 7 mm / 8 mm / 9 mm (Custom grading available) Protein Content: High (18% – 22% approx.) Packing standards : Packing would done based on requirement and Private Label / Custom Branding available",
      benefits:
        "Rich in fiber, protein, and essential minerals. Supports bone health.",
      category: "pulses",
    },
    {
      name: "Toor Dal (Red Gram)",
      description:
        "L&P Food Exports and Imports supplies superior quality Toor Dal (Pigeon Pea) sourced from trusted farms and processed under strict quality control standards. Known for its rich taste, high protein value, and consistent cooking quality, our Toor Dal meets international export specifications. India is one of the largest producers of Toor Dal, ensuring reliable supply and premium quality for global buyers. Moisture: Max 10% – 12% Protein Content: 20% – 22% approx Processing: Machine cleaned & Sortex processed Packing standards Packing would done based on requirement and Private Label / Custom Branding available",
      benefits:
        "Excellent protein source, rich in fiber and essential amino acids.",
      category: "pulses",
    },
    {
      name: "Cashew",
      description:
        "L&P Food Exports and Imports offers superior quality Indian cashew nuts sourced from trusted processors and graded as per international export standards. Our cashews are hygienically processed, carefully sorted, and packed to preserve freshness, taste, and nutritional value. Indian cashews are globally recognized for their rich flavor, creamy texture, and premium quality. Available Grades We supply all major export grades: White Whole (WW) ⦁	WW180 ⦁	WW210 ⦁	WW240 ⦁	WW320 ⦁	WW450 Packing Options: Packing would done based on requirement and Private Label / Custom Branding available",
      benefits:
        "Rich in healthy fats, minerals, and antioxidants. Supports heart health.",
      category: "seeds-nuts",
    },
    {
      name: "Makhana (Phool Makhana)",
      description:
        "L&P Food Exports and Imports supplies high-quality Makhana (Phool Makhana), also known as Fox Nuts or Popped Lotus Seeds. Sourced from trusted farms and processed under hygienic conditions, our Makhana is carefully graded to ensure superior taste, size uniformity, and export-quality standards. Widely recognized as a healthy snack and superfood, Makhana is rich in protein, fiber, and antioxidants. ⦁	Moisture: Max 5% ⦁	Purity: 98% – 99% Size Grades: Small / Medium / Large / Premium Packing Options: Packing would done based on requirement and Private Label / Custom Branding available",
      benefits:
        "Low in calories, high in minerals and antioxidants. Supports bone and digestive health.",
      category: "seeds-nuts",
    },
    {
      name: "Mustard Seeds",
      description:
        "L&P Food Exports and Imports supplies high-quality Mustard Seeds, carefully sourced from trusted farms and processed under strict hygienic conditions. Our mustard seeds are thoroughly cleaned, machine sorted, and graded to ensure superior aroma, uniform size, high oil content, and export-quality standards. Widely used in cooking, spice blends, oil extraction, and food processing industries, mustard seeds are valued for their strong flavor and nutritional benefits. Available Variants: Black / Brown / Yellow Mustard Seeds • Moisture: Max 8% • Purity: 98% – 99% • Admixture: Max 1% • Oil Content: High natural oil percentage • Size Grades: Standard / Bold / Premium. Packing Options: Packing will be done based on requirement. Private Label / Custom Branding available.",
      benefits:
        "Rich in selenium, omega-3, and antioxidants. Supports cardiovascular health.",
      category: "seeds-nuts",
    },
    {
      name: "Red Chilli",
      description:
        "L&P Food Exports and Imports supplies high-quality Indian Red Chilli sourced from major chilli-growing regions of India. Our chillies are carefully sun-dried, cleaned, and graded to meet international export standards. Indian red chillies are globally known for their vibrant color, strong aroma, and high pungency levels. ⦁	Teja (S17) – High pungency, export favorite ⦁	Byadgi – Famous for deep red color & mild spice ⦁	334 (Warangal) – Balanced pungency & color ⦁	Guntur Chilli – Globally recognized export variety Moisture: Max 10% – 12% Aflatoxin: As per importing country norms Available Forms: ⦁	Whole Dried Red Chilli ⦁	Stemless Chilli ⦁	Chilli Powder ⦁	Crushed Chilli Packing Options: Packing would done based on requirement and Private Label / Custom Branding available Vacuum packing available for powder form.",
      benefits:
        "Rich in capsaicin, vitamin C, and antioxidants. Boosts metabolism.",
      category: "spices",
    },
    {
      name: "Tamarind",
      description:
        "L&P Food Exports and Imports supplies high-quality Tamarind sourced from trusted farms across India. Carefully processed and packed under hygienic conditions, our tamarind meets international export standards and is widely used in food processing, culinary applications, and seasoning industries. Indian tamarind is known for its rich sour taste, dark brown pulp, and strong aroma. Available Forms: Tamarind with Seed, Seedless Tamarind Block, Tamarind Paste. Moisture: 15% – 20% Max. Packing Options: Packing would done based on requirement and Private Label / Custom Branding available",
      benefits:
        "Rich in vitamin C, potassium, and antioxidants. Supports digestive health.",
      category: "spices",
    },
    {
      name: "Basmati Rice",
      description:
        "L&P Food Exports and Imports is a trusted supplier of high-quality Indian rice varieties sourced from reputed mills and processed under strict quality control standards. Our rice is sortex cleaned, hygienically packed, and exported in compliance with international food safety regulations. India is one of the largest rice exporters in the world, offering a wide range of aromatic and non-aromatic rice suitable for diverse culinary preferences. Basmati Rice Known for its extra-long grains, natural aroma, and excellent elongation after cooking. Available Varieties: ⦁	1121 Basmati Rice (Extra Long Grain) ⦁	1509 Basmati Rice ⦁	Pusa Basmati Rice ⦁	Traditional Basmati Rice ⦁	Sugandha Basmati Rice",
      benefits:
        "Easy to use, preserves nutrients, excellent for baking and cooking.",
      category: "rice",
    },
    {
      name: "Non Basmati Rice",
      description:
        "Our Non-Basmati Rice is sourced from trusted Indian farms and processed under strict quality control to meet international export standards. Known for its consistent grain quality, soft texture, and versatile cooking performance, it is ideal for supermarkets, distributors, food service providers, and bulk buyers worldwide. We offer multiple Non-Basmati varieties with flexible packaging options including retail packs and bulk supply. Each shipment is hygienically processed, sortex cleaned, and carefully packed to ensure freshness, purity, and reliable supply for global markets. Available Varieties: ⦁	Sona Masoori Rice ⦁	IR 64 Rice ⦁	Swarna Rice ⦁	Ponni Rice ⦁	PR 11 / PR 14 ⦁	Matta Rice (Red Rice) Processing Types: ⦁	Raw ⦁	Steam ⦁	Parboiled ⦁	Broken Rice (5% to 100% broken available) Moisture: 12% – 14% Max Polishing: Single / Double / Silky Polish Crop Year: Current / Aged (if required) All rice is machine cleaned, colour sorted, and free from live infestation. Packaging Options ⦁	25 kg / 50 kg PP Bags ⦁	25 kg / 50 kg BOPP Printed Bags ⦁	1 kg / 5 kg / 10 kg Retail Packing ⦁	Custom Packing,Private Label & Branding Available",
      benefits:
        "Easy to use, preserves nutrients, excellent for baking and cooking.",
      category: "rice",
    },
    {
      name: "Jaggery",
      description:
        "L&P Food Exports and Imports offers premium quality Cane Jaggery products, processed from fresh sugarcane juice using traditional, chemical-free methods. Our jaggery retains its natural minerals, rich caramel flavor, and authentic texture, making it an ideal alternative to refined sugar. We supply export-grade jaggery suitable for wholesale, retail, and food manufacturing industries worldwide. Our Jaggery Range ⦁	Jaggery Blocks ⦁	Jaggery Balls ⦁	Jaggery Powder ⦁	Custom Shapes & Private Label Packaging (On Request). Product Highlights ⦁	100% Natural & Chemical-Free ⦁	Golden Brown to Dark Brown Colour ⦁	Rich, Caramel Sweetness ⦁	Hygienically Processed ⦁	Bulk & Retail Packaging Available ⦁	Global Export Standards Maintained",
      benefits:
        "Rich in minerals, supports digestion and provides natural energy.",
      category: "others",
    },
  ];

  const categories = {
    fruits: { name: "Fruits" },
    pulses: { name: "Pulses" },
    "seeds-nuts": { name: "Seeds & Nuts" },
    spices: { name: "Spices" },
    rice: { name: "Rice" },
    others: { name: "Others" },
  };

  const catData = categories[categoryId];
  const catProducts = products.filter((p) => p.category === categoryId);

  const filteredProducts = catProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  const handleOrderNow = (productName) => {
    const phoneNumber = "9966857848";
    const message = `Hello! I am interested in ordering ${productName}. Please provide more details.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleQuickInquiry = (productName) => {
    const phoneNumber = "9966857848";
    const message = `Hi! I would like to make a quick inquiry about ${productName}.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!catData) {
    return (
      <section className="products-section">
        <div className="products-container">
          <h2 className="section-title">Category Not Found</h2>
          <p className="products-intro">
            The category you're looking for doesn't exist.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="products-section">
      <div className="products-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.button
            className="back-to-categories-btn"
            onClick={() => navigate("/")}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Categories
          </motion.button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            <span style={{ fontSize: "3rem" }}>{catData.icon}</span>
            <h2 className="section-title" style={{ margin: 0 }}>
              {catData.name}
            </h2>
          </div>

          <div className="product-controls">
            <div className="search-box">
              <svg
                className="search-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="sort-controls">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="name">Sort by Name</option>
              </select>
              <div className="product-count">
                {sortedProducts.length}{" "}
                {sortedProducts.length === 1 ? "Product" : "Products"}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="products-grid-category">
          {sortedProducts.length > 0 ? (
            sortedProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="product-card-category"
                whileHover={{ scale: 1.05 }}
              >
                <div className="product-image-container">
                  <img
                    src={getProductImage(product.name, product.category)}
                    alt={product.name}
                    className="product-img"
                  />
                </div>
                <h3>{product.name}</h3>
                <p className="product-description">
                  {product.description.split("⦁").map((part, i) =>
                    i === 0 ? (
                      part
                    ) : (
                      <span
                        key={i}
                        style={{ display: "block", marginLeft: "1rem" }}
                      >
                        • {part.trim()}
                      </span>
                    ),
                  )}
                </p>
                <div className="product-benefits">
                  <strong>Health Benefits:</strong>
                  <p>{product.benefits}</p>
                </div>
                <div className="product-actions">
                  <motion.button
                    className="order-now-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleOrderNow(product.name)}
                  >
                    Order Now
                  </motion.button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="empty-icon">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your search terms</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CategoryProducts;
