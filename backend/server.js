const express = require('express');
const cors = require('cors');
const { getAllSpots, getSuggestion } = require('./suggestionEngine');

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// --- STATE DATA (All 28 States with Coordinates) ---
const statesData = [
    {
        state: "Andhra Pradesh",
        description: "The 'Koh-i-Noor of India', famous for its temples, rich culture, and spicy cuisine.",
        image: "https://www.transindiatravels.com/wp-content/uploads/visakhapatnam-1.jpg",
        places: {
            famous: [
                { id: 'ap01', name: 'Tirumala Temple', city: 'Tirupati', image: 'https://i1.wp.com/test.tirumalesamatrimony.com/wp-content/uploads/2015/11/Maha-Dwaram-Of-The-Tirumala-Temple.jpg?fit=964%2C528', latitude: 13.6833, longitude: 79.3500 },
                { id: 'ap02', name: 'Borra Caves', city: 'Visakhapatnam', image: 'https://live.staticflickr.com/2285/2275658089_b9e05c417d_b.jpg', latitude: 18.2800, longitude: 83.0394 },
                { id: 'ap03', name: 'Araku Valley', city: 'Visakhapatnam', image: 'https://blog.thomascook.in/wp-content/uploads/2019/11/araku-valley.jpg', latitude: 18.3333, longitude: 82.8667 },
                { id: 'ap04', name: 'Belum Caves', city: 'Kurnool', image: 'https://img.onmanorama.com/content/dam/mm/en/travel/outside-kerala/images/2022/6/8/belum-caves-4.jpg.transform/845x440/image.jpg', latitude: 15.1026, longitude: 78.1105 },
                { id: 'ap05', name: 'Srisailam Temple', city: 'Srisailam', image: 'https://assets.thehansindia.com/h-upload/2020/02/13/262739-srisailam.jpg', latitude: 16.0733, longitude: 78.8683 },
                { id: 'ap06', name: 'Lepakshi', city: 'Anantapur', image: 'https://staticimg.amarujala.com/assets/images/2019/09/13/750x506/lepakshi-temple-andhra-pradesh_1568370847.jpeg', latitude: 13.8041, longitude: 77.6089 },
                { id: 'ap07', name: 'Kanaka Durga Temple', city: 'Vijayawada', image: 'https://tse3.mm.bing.net/th/id/OIP.o9pvHROGtz90nOUDmPDhZwHaDt?pid=Api&P=0&h=180', latitude: 16.5152, longitude: 80.6096 },
                { id: 'ap08', name: 'Simhachalam Temple', city: 'Visakhapatnam', image: 'https://myoksha.com/wp-content/uploads/2016/12/Simhachalam-Narasimha-Swamy-Temple.jpg', latitude: 17.7668, longitude: 83.2468 }
            ],
            hidden: [
                { id: 'ap09', name: 'Gandikota Canyon', city: 'Gandikota', image: 'https://pixahive.com/wp-content/uploads/2021/01/Grand-Canyon-of-India-at-Gandikota-Andhra-Prades-270808-pixahive.jpg', latitude: 14.8142, longitude: 78.2858 },
                { id: 'ap10', name: 'Talakona Waterfalls', city: 'Chittoor', image: 'http://www.trawell.in/admin/images/upload/049130937Talakona_Main.jpg', latitude: 13.8136, longitude: 79.1979 },
                { id: 'ap11', name: 'Ethipothala Falls', city: 'Guntur', image: 'https://www.siasat.com/wp-content/uploads/2022/08/ethipothala.jpg', latitude: 16.4866, longitude: 79.2789 },
                { id: 'ap12', name: 'Coringa Wildlife Sanctuary', city: 'Kakinada', image: 'https://walk4health.in/images/Wooden_Bridge_Light_House_04.jpg', latitude: 16.8045, longitude: 82.2359 },
                { id: 'ap13', name: 'Uppalapadu Bird Sanctuary', city: 'Guntur', image: 'https://media.assettype.com/TNIE/import/2021/3/1/original/Uppalapadu.jpg?w=1200&ar=40:21&auto=format%2Ccompress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100', latitude: 16.2572, longitude: 80.4079 },
                { id: 'ap14', name: 'Kondaveedu Fort', city: 'Guntur', image: 'https://2.bp.blogspot.com/-HUUT93q4JCM/WezKfA-OJWI/AAAAAAAAWIo/L_0DPL5_ePg5eWL7zIHoGjc3ckI8QXBkQCLcBGAs/s1600/Kondaveedu-fort.jpg', latitude: 16.2559, longitude: 80.2721 },
                { id: 'ap15', name: 'Maredumilli', city: 'East Godavari', image: 'https://www.trawell.in/admin/images/upload/2451501000Maredumilli_Rampa_Falls.jpg', latitude: 17.6000, longitude: 81.7333 }
            ]
        }
    },
    {
        state: "Arunachal Pradesh",
        description: "The 'Land of the Dawn-Lit Mountains', known for its pristine beauty and serene monasteries.",
        image: "https://www.tourism-of-india.com/blog/wp-content/uploads/2021/10/tawang.jpg",
        places: {
            famous: [
                { id: 'ar01', name: 'Tawang Monastery', city: 'Tawang', image: 'https://images.unsplash.com/photo-1617699368032-53229a4b0b12?w=500&q=80', latitude: 27.5873, longitude: 91.8573 },
                { id: 'ar02', name: 'Ziro Valley', city: 'Ziro', image: 'https://placehold.co/600x400/333/fff?text=Ziro+Valley', latitude: 27.6322, longitude: 93.8344 },
                { id: 'ar03', name: 'Sela Pass', city: 'Tawang', image: 'https://placehold.co/600x400/444/fff?text=Sela+Pass', latitude: 27.4985, longitude: 92.1039 },
                { id: 'ar04', name: 'Namdapha National Park', city: 'Changlang', image: 'https://placehold.co/600x400/555/fff?text=Namdapha+Park', latitude: 27.4932, longitude: 96.4851 },
                { id: 'ar05', name: 'Bomdila', city: 'Bomdila', image: 'https://placehold.co/600x400/666/fff?text=Bomdila', latitude: 27.2558, longitude: 92.4082 },
                { id: 'ar06', name: 'Dirang', city: 'Dirang', image: 'https://placehold.co/600x400/777/fff?text=Dirang', latitude: 27.3621, longitude: 92.2683 },
                { id: 'ar07', name: 'Itanagar', city: 'Itanagar', image: 'https://placehold.co/600x400/888/fff?text=Itanagar', latitude: 27.1006, longitude: 93.6062 },
                { id: 'ar08', name: 'Roing', city: 'Roing', image: 'https://placehold.co/600x400/999/fff?text=Roing', latitude: 28.1517, longitude: 95.8341 }
            ],
            hidden: [
                { id: 'ar09', name: 'Mechuka Valley', city: 'Mechuka', image: 'https://images.unsplash.com/photo-1628261278997-14e350058694?w=500&q=80', latitude: 28.6015, longitude: 94.1352 },
                { id: 'ar10', name: 'Anini', city: 'Dibang Valley', image: 'https://placehold.co/600x400/aaa/fff?text=Anini', latitude: 28.7758, longitude: 95.8943 },
                { id: 'ar11', name: 'Dambuk', city: 'Lower Dibang Valley', image: 'https://placehold.co/600x400/bbb/fff?text=Dambuk', latitude: 28.3229, longitude: 95.6433 },
                { id: 'ar12', name: 'Mayodia Pass', city: 'Upper Dibang Valley', image: 'https://placehold.co/600x400/ccc/fff?text=Mayodia+Pass', latitude: 28.2589, longitude: 95.8893 },
                { id: 'ar13', name: 'Golden Pagoda', city: 'Namsai', image: 'https://placehold.co/600x400/ddd/fff?text=Golden+Pagoda', latitude: 27.6713, longitude: 95.8617 },
                { id: 'ar14', name: 'Pasighat', city: 'East Siang', image: 'https://placehold.co/600x400/eee/fff?text=Pasighat', latitude: 28.0682, longitude: 95.3333 },
                { id: 'ar15', name: 'Walong', city: 'Anjaw', image: 'https://placehold.co/600x400/fff/000?text=Walong', latitude: 28.1026, longitude: 97.0308 }
            ]
        }
    },
    {
        state: "Assam",
        description: "Home to the one-horned rhinoceros, lush tea gardens, and the mighty Brahmaputra river.",
        image: "https://img.nayatrip.com/images/state/big/ASSAM.jpg",
        places: {
            famous: [
                { id: 'as01', name: 'Kaziranga National Park', city: 'Golaghat', image: 'https://images.unsplash.com/photo-1543958245-534a86b037ea?w=500&q=80', latitude: 26.5775, longitude: 93.1706 },
                { id: 'as02', name: 'Manas National Park', city: 'Baksa', image: 'https://placehold.co/600x400/333/fff?text=Manas+Park', latitude: 26.7198, longitude: 90.9329 },
                { id: 'as03', name: 'Kamakhya Temple', city: 'Guwahati', image: 'https://placehold.co/600x400/444/fff?text=Kamakhya+Temple', latitude: 26.1664, longitude: 91.7058 },
                { id: 'as04', name: 'Majuli Island', city: 'Majuli', image: 'https://images.unsplash.com/photo-1625428416321-bc1e5917a41a?w=500&q=80', latitude: 26.9158, longitude: 94.1088 },
                { id: 'as05', name: 'Guwahati', city: 'Guwahati', image: 'https://placehold.co/600x400/666/fff?text=Guwahati', latitude: 26.1445, longitude: 91.7362 },
                { id: 'as06', name: 'Sivasagar', city: 'Sivasagar', image: 'https://placehold.co/600x400/777/fff?text=Sivasagar', latitude: 26.9901, longitude: 94.6366 },
                { id: 'as07', name: 'Hajo', city: 'Kamrup', image: 'https://placehold.co/600x400/888/fff?text=Hajo', latitude: 26.2427, longitude: 91.5363 },
                { id: 'as08', name: 'Dibrugarh Tea Gardens', city: 'Dibrugarh', image: 'https://placehold.co/600x400/999/fff?text=Dibrugarh', latitude: 27.4728, longitude: 94.9120 }
            ],
            hidden: [
                { id: 'as09', name: 'Haflong', city: 'Dima Hasao', image: 'https://placehold.co/600x400/aaa/fff?text=Haflong', latitude: 25.1764, longitude: 93.0232 },
                { id: 'as10', name: 'Dipor Bil', city: 'Guwahati', image: 'https://placehold.co/600x400/bbb/fff?text=Dipor+Bil', latitude: 26.1215, longitude: 91.6548 },
                { id: 'as11', name: 'Panimoor Falls', city: 'Dima Hasao', image: 'https://placehold.co/600x400/ccc/fff?text=Panimoor+Falls', latitude: 25.5539, longitude: 92.8364 },
                { id: 'as12', name: 'Garampani Sanctuary', city: 'Karbi Anglong', image: 'https://placehold.co/600x400/ddd/fff?text=Garampani', latitude: 26.0667, longitude: 93.0667 },
                { id: 'as13', name: 'Umananda Island', city: 'Guwahati', image: 'https://placehold.co/600x400/eee/fff?text=Umananda+Island', latitude: 26.1925, longitude: 91.7508 },
                { id: 'as14', name: 'Digboi', city: 'Tinsukia', image: 'https://placehold.co/600x400/fff/000?text=Digboi', latitude: 27.3872, longitude: 95.6200 },
                { id: 'as15', name: 'Sualkuchi', city: 'Kamrup', image: 'https://placehold.co/600x400/111/fff?text=Sualkuchi', latitude: 26.1700, longitude: 91.5700 }
            ]
        }
    },
    {
        state: "Bihar",
        description: "The land of ancient empires and enlightenment, with deep historical and spiritual roots.",
        image: "https://www.tourmyindia.com/socialimg/bihar-tourism.jpg",
        places: {
            famous: [
                { id: 'br01', name: 'Mahabodhi Temple', city: 'Bodh Gaya', image: 'https://images.unsplash.com/photo-1594715543584-919421f1a546?w=500&q=80', latitude: 24.6961, longitude: 84.9912 },
                { id: 'br02', name: 'Nalanda University Ruins', city: 'Nalanda', image: 'https://images.unsplash.com/photo-1605285229868-8a2a3a5d8e0c?w=500&q=80', latitude: 25.1353, longitude: 85.4446 },
                { id: 'br03', name: 'Rajgir', city: 'Nalanda', image: 'https://placehold.co/600x400/444/fff?text=Rajgir', latitude: 25.0298, longitude: 85.4211 },
                { id: 'br04', name: 'Vaishali', city: 'Vaishali', image: 'https://placehold.co/600x400/555/fff?text=Vaishali', latitude: 25.9922, longitude: 85.1118 },
                { id: 'br05', name: 'Patna Sahib Gurudwara', city: 'Patna', image: 'https://placehold.co/600x400/666/fff?text=Patna+Sahib', latitude: 25.5905, longitude: 85.2255 },
                { id: 'br06', name: 'Vikramshila Ruins', city: 'Bhagalpur', image: 'https://placehold.co/600x400/777/fff?text=Vikramshila', latitude: 25.3139, longitude: 87.2889 },
                { id: 'br07', name: 'Gaya', city: 'Gaya', image: 'https://placehold.co/600x400/888/fff?text=Gaya', latitude: 24.7969, longitude: 85.0089 },
                { id: 'br08', name: 'Pawapuri', city: 'Nalanda', image: 'https://placehold.co/600x400/999/fff?text=Pawapuri', latitude: 25.1872, longitude: 85.6267 }
            ],
            hidden: [
                { id: 'br09', name: 'Barabar Caves', city: 'Jehanabad', image: 'https://placehold.co/600x400/aaa/fff?text=Barabar+Caves', latitude: 25.0064, longitude: 85.0617 },
                { id: 'br10', name: 'Rohtasgarh Fort', city: 'Rohtas', image: 'https://placehold.co/600x400/bbb/fff?text=Rohtasgarh+Fort', latitude: 24.6294, longitude: 83.9100 },
                { id: 'br11', name: 'Kaimur Wildlife Sanctuary', city: 'Kaimur', image: 'https://placehold.co/600x400/ccc/fff?text=Kaimur+Sanctuary', latitude: 24.7833, longitude: 83.7167 },
                { id: 'br12', name: 'Telhar Kund', city: 'Kaimur', image: 'https://placehold.co/600x400/ddd/fff?text=Telhar+Kund', latitude: 24.8398, longitude: 83.5670 },
                { id: 'br13', name: 'Griddhakuta Peak', city: 'Rajgir', image: 'https://placehold.co/600x400/eee/fff?text=Vulture+Peak', latitude: 25.0118, longitude: 85.4418 },
                { id: 'br14', name: 'Kanwar Lake Bird Sanctuary', city: 'Begusarai', image: 'https://placehold.co/600x400/fff/000?text=Kanwar+Lake', latitude: 25.6333, longitude: 86.1333 },
                { id: 'br15', name: 'Madhubani', city: 'Madhubani', image: 'https://placehold.co/600x400/111/fff?text=Madhubani', latitude: 26.3683, longitude: 86.0792 }
            ]
        }
    },
    {
        state: "Chhattisgarh",
        description: "A treasure trove of tribal culture, ancient caves, and spectacular waterfalls.",
        image: "https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/tourist-places-in-chhattisgarh.jpg",
        places: {
            famous: [
                { id: 'cg01', name: 'Chitrakote Falls', city: 'Jagdalpur', image: 'https://images.unsplash.com/photo-1605301988343-2b27948a38e3?w=500&q=80', latitude: 19.2081, longitude: 81.7107 },
                { id: 'cg02', name: 'Kanger Valley National Park', city: 'Bastar', image: 'https://placehold.co/600x400/222/fff?text=Kanger+Valley', latitude: 18.8833, longitude: 81.9333 },
                { id: 'cg03', name: 'Danteshwari Temple', city: 'Dantewada', image: 'https://placehold.co/600x400/333/fff?text=Danteshwari', latitude: 18.8988, longitude: 81.3533 },
                { id: 'cg04', name: 'Barnawapara Wildlife Sanctuary', city: 'Mahasamund', image: 'https://placehold.co/600x400/444/fff?text=Barnawapara', latitude: 21.3667, longitude: 82.3833 },
                { id: 'cg05', name: 'Tirathgarh Falls', city: 'Bastar', image: 'https://placehold.co/600x400/555/fff?text=Tirathgarh', latitude: 18.9167, longitude: 81.8500 },
                { id: 'cg06', name: 'Mainpat', city: 'Surguja', image: 'https://placehold.co/600x400/666/fff?text=Mainpat', latitude: 22.8250, longitude: 83.2750 },
                { id: 'cg07', name: 'Rajim', city: 'Gariaband', image: 'https://placehold.co/600x400/777/fff?text=Rajim', latitude: 20.9667, longitude: 81.8833 },
                { id: 'cg08', name: 'Sirpur', city: 'Mahasamund', image: 'https://placehold.co/600x400/888/fff?text=Sirpur', latitude: 21.3250, longitude: 82.1833 }
            ],
            hidden: [
                { id: 'cg09', name: 'Kutumsar Caves', city: 'Bastar', image: 'https://placehold.co/600x400/999/fff?text=Kutumsar+Caves', latitude: 18.8681, longitude: 81.9353 },
                { id: 'cg10', name: 'Bhoramdeo Temple', city: 'Kawardha', image: 'https://placehold.co/600x400/aaa/fff?text=Bhoramdeo', latitude: 22.1000, longitude: 81.0167 },
                { id: 'cg11', name: 'Achanakmar Tiger Reserve', city: 'Bilaspur', image: 'https://placehold.co/600x400/bbb/fff?text=Achanakmar', latitude: 22.5833, longitude: 81.7500 },
                { id: 'cg12', 'name': 'Kailash Gufa', city: 'Jashpur', image: 'https://placehold.co/600x400/ccc/fff?text=Kailash+Gufa', latitude: 22.7500, longitude: 83.9167 },
                { id: 'cg13', name: 'Madku Dweep', city: 'Bilaspur', image: 'https://placehold.co/600x400/ddd/fff?text=Madku+Dweep', latitude: 21.9056, longitude: 81.8889 },
                { id: 'cg14', name: 'Gadiya Mountain', city: 'Kanker', image: 'https://placehold.co/600x400/eee/fff?text=Gadiya+Mountain', latitude: 20.2667, longitude: 81.4000 },
                { id: 'cg15', name: 'Charre Marre Waterfall', city: 'Kanker', image: 'https://placehold.co/600x400/fff/000?text=Charre+Marre', latitude: 20.4500, longitude: 81.2500 }
            ]
        }
    },
    {
        state: "Goa",
        description: "India's party capital, famous for its sun-kissed beaches, vibrant nightlife, and Portuguese heritage.",
        image: "https://www.hindustantimes.com/ht-img/img/2023/04/19/1600x900/sumit-sourav-eSRtxPd9q1c-unsplash_1681899378778_1681899406086.jpg",
        places: {
            famous: [
                { id: 'ga01', name: 'Baga Beach', city: 'North Goa', image: 'https://images.unsplash.com/photo-1570222890232-a502a941313d?w=500&q=80', latitude: 15.5562, longitude: 73.7517 },
                { id: 'ga02', name: 'Calangute Beach', city: 'North Goa', image: 'https://placehold.co/600x400/333/fff?text=Calangute', latitude: 15.5478, longitude: 73.7600 },
                { id: 'ga03', name: 'Palolem Beach', city: 'South Goa', image: 'https://placehold.co/600x400/444/fff?text=Palolem', latitude: 15.0100, longitude: 74.0233 },
                { id: 'ga04', name: 'Dudhsagar Falls', city: 'Sonaulim', image: 'https://placehold.co/600x400/555/fff?text=Dudhsagar', latitude: 15.3144, longitude: 74.3144 },
                { id: 'ga05', name: 'Basilica of Bom Jesus', city: 'Old Goa', image: 'https://placehold.co/600x400/666/fff?text=Bom+Jesus', latitude: 15.5009, longitude: 73.9116 },
                { id: 'ga06', name: 'Fort Aguada', city: 'Candolim', image: 'https://placehold.co/600x400/777/fff?text=Fort+Aguada', latitude: 15.4933, longitude: 73.7744 },
                { id: 'ga07', name: 'Anjuna Flea Market', city: 'Anjuna', image: 'https://placehold.co/600x400/888/fff?text=Anjuna+Market', latitude: 15.5800, longitude: 73.7400 },
                { id: 'ga08', name: 'Titos Lane', city: 'Baga', image: 'https://placehold.co/600x400/999/fff?text=Titos+Lane', latitude: 15.5567, longitude: 73.7523 }
            ],
            hidden: [
                { id: 'ga09', name: 'Butterfly Beach', city: 'South Goa', image: 'https://images.unsplash.com/photo-1614983643442-749375b4cf4f?w=500&q=80', latitude: 15.0017, longitude: 74.0150 },
                { id: 'ga10', name: 'Harvalem Falls', city: 'Sanquelim', image: 'https://placehold.co/600x400/aaa/fff?text=Harvalem+Falls', latitude: 15.5500, longitude: 73.9833 },
                { id: 'ga11', name: 'Divar Island', city: 'North Goa', image: 'https://placehold.co/600x400/bbb/fff?text=Divar+Island', latitude: 15.5167, longitude: 73.9500 },
                { id: 'ga12', name: 'Netravali Wildlife Sanctuary', city: 'South Goa', image: 'https://placehold.co/600x400/ccc/fff?text=Netravali', latitude: 15.0833, longitude: 74.2500 },
                { id: 'ga13', name: 'Kakolem Beach', city: 'Canacona', image: 'https://placehold.co/600x400/ddd/fff?text=Kakolem+Beach', latitude: 15.0450, longitude: 74.0083 },
                { id: 'ga14', name: 'Sinquerim Fort', city: 'Sinquerim', image: 'https://placehold.co/600x400/eee/fff?text=Sinquerim+Fort', latitude: 15.5000, longitude: 73.7667 },
                { id: 'ga15', name: 'Pequeno Island', city: 'Vasco da Gama', image: 'https://placehold.co/600x400/fff/000?text=Pequeno+Island', latitude: 15.3833, longitude: 73.8000 }
            ]
        }
    },
    {
        state: "Gujarat",
        description: "A land of legends and lions, featuring rich history, unique wildlife, and vibrant textiles.",
        image: "https://3.bp.blogspot.com/-QPDHWud6Tvk/UxHMN4Kpo7I/AAAAAAAAGv0/-IHaLPjG9T8/s1600/Mahabat-ka-Maqbara.jpg",
        places: {
            famous: [
                { id: 'gj01', name: 'Statue of Unity', city: 'Kevadia', image: 'https://images.unsplash.com/photo-1601680466323-3abf70a5a2a8?w=500&q=80', latitude: 21.8380, longitude: 73.7191 },
                { id: 'gj02', name: 'Rann of Kutch', city: 'Kutch', image: 'https://images.unsplash.com/photo-1614888623223-ac76e65a0f6a?w=500&q=80', latitude: 23.7333, longitude: 70.0000 },
                { id: 'gj03', name: 'Gir National Park', city: 'Junagadh', image: 'https://placehold.co/600x400/444/fff?text=Gir+Park', latitude: 21.2833, longitude: 70.8333 },
                { id: 'gj04', name: 'Sabarmati Ashram', city: 'Ahmedabad', image: 'https://placehold.co/600x400/555/fff?text=Sabarmati', latitude: 23.0617, longitude: 72.5800 },
                { id: 'gj05', name: 'Somnath Temple', city: 'Veraval', image: 'https://placehold.co/600x400/666/fff?text=Somnath', latitude: 20.9000, longitude: 70.4000 },
                { id: 'gj06', name: 'Dwarkadhish Temple', city: 'Dwarka', image: 'https://placehold.co/600x400/777/fff?text=Dwarkadhish', latitude: 22.2383, longitude: 68.9678 },
                { id: 'gj07', name: 'Adalaj Stepwell', city: 'Adalaj', image: 'https://placehold.co/600x400/888/fff?text=Adalaj', latitude: 23.1667, longitude: 72.5833 },
                { id: 'gj08', name: 'Champaner-Pavagadh', city: 'Panchmahal', image: 'https://placehold.co/600x400/999/fff?text=Champaner', latitude: 22.4833, longitude: 73.5333 }
            ],
            hidden: [
                { id: 'gj09', name: 'Lakhpat Fort', city: 'Kutch', image: 'https://placehold.co/600x400/aaa/fff?text=Lakhpat+Fort', latitude: 23.8333, longitude: 68.7833 },
                { id: 'gj10', name: 'Polo Forest', city: 'Sabarkantha', image: 'https://placehold.co/600x400/bbb/fff?text=Polo+Forest', latitude: 24.1833, longitude: 73.1333 },
                { id: 'gj11', name: 'Marine National Park', city: 'Jamnagar', image: 'https://placehold.co/600x400/ccc/fff?text=Marine+Park', latitude: 22.4667, longitude: 69.8333 },
                { id: 'gj12', name: 'Dholavira', city: 'Kutch', image: 'https://placehold.co/600x400/ddd/fff?text=Dholavira', latitude: 23.8833, longitude: 70.2167 },
                { id: 'gj13', name: 'Saputara', city: 'Dang', image: 'https://placehold.co/600x400/eee/fff?text=Saputara', latitude: 20.5833, longitude: 73.7500 },
                { id: 'gj14', name: 'Wilson Hills', city: 'Valsad', image: 'https://placehold.co/600x400/fff/000?text=Wilson+Hills', latitude: 20.5500, longitude: 73.1333 },
                { id: 'gj15', name: 'Gopnath Beach', city: 'Bhavnagar', image: 'https://placehold.co/600x400/111/fff?text=Gopnath+Beach', latitude: 21.2167, longitude: 72.1000 }
            ]
        }
    },
    {
        state: "Haryana",
        description: "The land of Mahabharata, a vibrant state with a rich agricultural heritage and historical sites.",
        image: "https://www.godigit.com/content/dam/godigit/directportal/en/contenthm/kurukshetra-haryana.jpg",
        places: {
            famous: [
                { id: 'hr01', name: 'Sultanpur National Park', city: 'Gurugram', image: 'https://placehold.co/600x400/333/fff?text=Sultanpur+Park', latitude: 28.4611, longitude: 76.8869 },
                { id: 'hr02', name: 'Pinjore Gardens', city: 'Pinjore', image: 'https://placehold.co/600x400/444/fff?text=Pinjore+Gardens', latitude: 30.7964, longitude: 76.9150 },
                { id: 'hr03', name: 'Kurukshetra', city: 'Kurukshetra', image: 'https://placehold.co/600x400/555/fff?text=Kurukshetra', latitude: 29.9695, longitude: 76.8783 },
                { id: 'hr04', name: 'Badkhal Lake', city: 'Faridabad', image: 'https://placehold.co/600x400/666/fff?text=Badkhal+Lake', latitude: 28.4053, longitude: 77.2667 },
                { id: 'hr05', name: 'Morni Hills', city: 'Panchkula', image: 'https://placehold.co/600x400/777/fff?text=Morni+Hills', latitude: 30.7000, longitude: 77.0833 },
                { id: 'hr06', name: 'Kingdom of Dreams', city: 'Gurugram', image: 'https://placehold.co/600x400/888/fff?text=Kingdom+of+Dreams', latitude: 28.4597, longitude: 77.0722 },
                { id: 'hr07', name: 'Damdama Lake', city: 'Gurugram', image: 'https://placehold.co/600x400/999/fff?text=Damdama+Lake', latitude: 28.3242, longitude: 77.0683 },
                { id: 'hr08', name: 'Cyber Hub', city: 'Gurugram', image: 'https://placehold.co/600x400/aaa/fff?text=Cyber+Hub', latitude: 28.4947, longitude: 77.0877 }
            ],
            hidden: [
                { id: 'hr09', name: 'Star Monument', city: 'Bhiwani', image: 'https://placehold.co/600x400/bbb/fff?text=Star+Monument', latitude: 28.8250, longitude: 76.1000 },
                { id: 'hr10', name: 'Rakhigarhi', city: 'Hisar', image: 'https://placehold.co/600x400/ccc/fff?text=Rakhigarhi', latitude: 29.2833, longitude: 76.1333 },
                { id: 'hr11', name: 'Nuh', city: 'Mewat', image: 'https://placehold.co/600x400/ddd/fff?text=Nuh', latitude: 28.1000, longitude: 77.0000 },
                { id: 'hr12', name: 'Tilyar Lake', city: 'Rohtak', image: 'https://placehold.co/600x400/eee/fff?text=Tilyar+Lake', latitude: 28.8833, longitude: 76.6167 },
                { id: 'hr13', name: 'Sheikh Chilli Tomb', city: 'Kurukshetra', image: 'https://placehold.co/600x400/fff/000?text=Sheikh+Chilli+Tomb', latitude: 29.9667, longitude: 76.8333 },
                { id: 'hr14', name: 'Firoz Shah Palace Complex', city: 'Hisar', image: 'https://placehold.co/600x400/111/fff?text=Firoz+Shah+Palace', latitude: 29.1500, longitude: 75.7167 },
                { id: 'hr15', name: 'Asigarh Fort', city: 'Hansi', image: 'https://placehold.co/600x400/222/fff?text=Asigarh+Fort', latitude: 29.1000, longitude: 75.9667 }
            ]
        }
    },
    {
        state: "Himachal Pradesh",
        description: "A Himalayan paradise offering stunning mountain landscapes, adventure sports, and spiritual retreats.",
        image: "https://www.clubmahindra.com/blog/media/section_images/a-309ef8760f09866.jpg",
        places: {
            famous: [
                { id: 'hp01', name: 'Shimla', city: 'Shimla', image: 'https://placehold.co/600x400/222/fff?text=Shimla', latitude: 31.1048, longitude: 77.1734 },
                { id: 'hp02', name: 'Manali', city: 'Manali', image: 'https://placehold.co/600x400/333/fff?text=Manali', latitude: 32.2396, longitude: 77.1887 },
                { id: 'hp03', name: 'Dharamshala', city: 'Dharamshala', image: 'https://placehold.co/600x400/444/fff?text=Dharamshala', latitude: 32.2190, longitude: 76.3234 },
                { id: 'hp04', name: 'Kullu', city: 'Kullu', image: 'https://placehold.co/600x400/555/fff?text=Kullu', latitude: 31.9578, longitude: 77.1095 },
                { id: 'hp05', name: 'Dalhousie', city: 'Dalhousie', image: 'https://placehold.co/600x400/666/fff?text=Dalhousie', latitude: 32.5300, longitude: 75.9800 },
                { id: 'hp06', name: 'Kasol', city: 'Kullu', image: 'https://placehold.co/600x400/777/fff?text=Kasol', latitude: 32.0100, longitude: 77.3150 },
                { id: 'hp07', name: 'Spiti Valley', city: 'Lahaul and Spiti', image: 'https://placehold.co/600x400/888/fff?text=Spiti+Valley', latitude: 32.2475, longitude: 78.0335 },
                { id: 'hp08', name: 'Rohtang Pass', city: 'Manali', image: 'https://images.unsplash.com/photo-1632523296992-54e749743e94?w=500&q=80', latitude: 32.3718, longitude: 77.2468 }
            ],
            hidden: [
                { id: 'hp09', name: 'Tirthan Valley', city: 'Kullu', image: 'https://images.unsplash.com/photo-1626621341517-bbf3759ff332?w=500&q=80', latitude: 31.6500, longitude: 77.3500 },
                { id: 'hp10', name: 'Malana', city: 'Kullu', image: 'https://placehold.co/600x400/aaa/fff?text=Malana', latitude: 32.0628, longitude: 77.2583 },
                { id: 'hp11', name: 'Chitkul', city: 'Kinnaur', image: 'https://placehold.co/600x400/bbb/fff?text=Chitkul', latitude: 31.3536, longitude: 78.4358 },
                { id: 'hp12', name: 'Barot', city: 'Mandi', image: 'https://placehold.co/600x400/ccc/fff?text=Barot', latitude: 32.0333, longitude: 76.8500 },
                { id: 'hp13', name: 'Pabbar Valley', city: 'Shimla', image: 'https://placehold.co/600x400/ddd/fff?text=Pabbar+Valley', latitude: 31.2500, longitude: 77.8333 },
                { id: 'hp14', name: 'Jibhi', city: 'Kullu', image: 'https://placehold.co/600x400/eee/fff?text=Jibhi', latitude: 31.6444, longitude: 77.2917 },
                { id: 'hp15', name: 'Shoja', city: 'Kullu', image: 'https://placehold.co/600x400/fff/000?text=Shoja', latitude: 31.6000, longitude: 77.3333 }
            ]
        }
    },
    {
        state: "Jharkhand",
        description: "Known as 'The Land of Forests', rich in minerals and home to scenic waterfalls and hills.",
        image: "https://as2.ftcdn.net/v2/jpg/05/24/04/51/1000_F_524045169_Cwlo71SHad3u0pTCIsOrbEDyDayoKOn9.jpg",
        places: {
            famous: [
                { id: 'jh01', name: 'Dassam Falls', city: 'Ranchi', image: 'https://placehold.co/600x400/555/fff?text=Dassam+Falls', latitude: 23.1500, longitude: 85.4500 },
                { id: 'jh02', name: 'Netarhat', city: 'Latehar', image: 'https://placehold.co/600x400/666/fff?text=Netarhat', latitude: 23.4833, longitude: 84.2667 },
                { id: 'jh03', name: 'Ranchi', city: 'Ranchi', image: 'https://placehold.co/600x400/777/fff?text=Ranchi', latitude: 23.3441, longitude: 85.3096 },
                { id: 'jh04', name: 'Jamshedpur', city: 'Jamshedpur', image: 'https://placehold.co/600x400/888/fff?text=Jamshedpur', latitude: 22.8046, longitude: 86.2029 },
                { id: 'jh05', name: 'Deoghar', city: 'Deoghar', image: 'https://placehold.co/600x400/999/fff?text=Deoghar', latitude: 24.4827, longitude: 86.6970 },
                { id: 'jh06', name: 'Hazaribagh National Park', city: 'Hazaribagh', image: 'https://placehold.co/600x400/aaa/fff?text=Hazaribagh+Park', latitude: 24.0833, longitude: 85.3333 },
                { id: 'jh07', name: 'Patratu Valley', city: 'Ramgarh', image: 'https://placehold.co/600x400/bbb/fff?text=Patratu+Valley', latitude: 23.6667, longitude: 85.2833 },
                { id: 'jh08', name: 'Shikharji', city: 'Giridih', image: 'https://placehold.co/600x400/ccc/fff?text=Shikharji', latitude: 23.9667, longitude: 86.3000 }
            ],
            hidden: [
                { id: 'jh09', name: 'Lodh Falls', city: 'Latehar', image: 'https://placehold.co/600x400/ddd/fff?text=Lodh+Falls', latitude: 23.6167, longitude: 84.2500 },
                { id: 'jh10', name: 'McCluskieganj', city: 'Ranchi', image: 'https://placehold.co/600x400/eee/fff?text=McCluskieganj', latitude: 23.6833, longitude: 85.0833 },
                { id: 'jh11', name: 'Tagore Hill', city: 'Ranchi', image: 'https://placehold.co/600x400/fff/000?text=Tagore+Hill', latitude: 23.3833, longitude: 85.3333 },
                { id: 'jh12', name: 'Betla National Park', city: 'Latehar', image: 'https://placehold.co/600x400/111/fff?text=Betla+Park', latitude: 23.8833, longitude: 84.1833 },
                { id: 'jh13', name: 'Maithon Dam', city: 'Dhanbad', image: 'https://placehold.co/600x400/222/fff?text=Maithon+Dam', latitude: 23.8333, longitude: 86.8167 },
                { id: 'jh14', name: 'Topchanchi Lake', city: 'Dhanbad', image: 'https://placehold.co/600x400/333/fff?text=Topchanchi+Lake', latitude: 23.9000, longitude: 86.2000 },
                { id: 'jh15', name: 'Kiriburu', city: 'West Singhbhum', image: 'https://placehold.co/600x400/444/fff?text=Kiriburu', latitude: 22.0833, longitude: 85.2833 }
            ]
        }
    },
    {
        state: "Karnataka",
        description: "A blend of ancient heritage and modern innovation, from palaces to tech hubs.",
        image: "https://karnatakatourism.org/wp-content/uploads/2020/05/MANJARABAD-FORT-Hassan.jpg",
        places: {
            famous: [
                { id: 'ka01', name: 'Hampi', city: 'Hospet', image: 'https://images.unsplash.com/photo-1598122421111-8f59e0a0300b?w=500&q=80', latitude: 15.3350, longitude: 76.4600 },
                { id: 'ka02', name: 'Mysore Palace', city: 'Mysore', image: 'https://placehold.co/600x400/333/fff?text=Mysore+Palace', latitude: 12.3051, longitude: 76.6552 },
                { id: 'ka03', name: 'Coorg', city: 'Madikeri', image: 'https://placehold.co/600x400/444/fff?text=Coorg', latitude: 12.4208, longitude: 75.7383 },
                { id: 'ka04', name: 'Gokarna', city: 'Gokarna', image: 'https://images.unsplash.com/photo-1604999333679-b86d_4738716?w=500&q=80', latitude: 14.5479, longitude: 74.3188 },
                { id: 'ka05', name: 'Jog Falls', city: 'Shimoga', image: 'https://placehold.co/600x400/666/fff?text=Jog+Falls', latitude: 14.2300, longitude: 74.8100 },
                { id: 'ka06', name: 'Badami Caves', city: 'Badami', image: 'https://placehold.co/600x400/777/fff?text=Badami+Caves', latitude: 15.9189, longitude: 75.6833 },
                { id: 'ka07', name: 'Chikmagalur', city: 'Chikmagalur', image: 'https://placehold.co/600x400/888/fff?text=Chikmagalur', latitude: 13.3167, longitude: 75.7667 },
                { id: 'ka08', name: 'Udupi', city: 'Udupi', image: 'https://placehold.co/600x400/999/fff?text=Udupi', latitude: 13.3322, longitude: 74.7461 }
            ],
            hidden: [
                { id: 'ka09', name: 'St. Mary\'s Islands', city: 'Udupi', image: 'https://placehold.co/600x400/aaa/fff?text=St.+Marys+Islands', latitude: 13.3500, longitude: 74.7000 },
                { id: 'ka10', name: 'Agumbe', city: 'Shimoga', image: 'https://placehold.co/600x400/bbb/fff?text=Agumbe', latitude: 13.5000, longitude: 75.1000 },
                { id: 'ka11', name: 'Dandeli', city: 'Uttara Kannada', image: 'https://placehold.co/600x400/ccc/fff?text=Dandeli', latitude: 15.2667, longitude: 74.6167 },
                { id: 'ka12', name: 'Aihole', city: 'Bagalkot', image: 'https://placehold.co/600x400/ddd/fff?text=Aihole', latitude: 16.0167, longitude: 75.8833 },
                { id: 'ka13', name: 'Maravanthe Beach', city: 'Udupi', image: 'https://placehold.co/600x400/eee/fff?text=Maravanthe', latitude: 13.6833, longitude: 74.6333 },
                { id: 'ka14', name: 'Talakaveri', city: 'Kodagu', image: 'https://placehold.co/600x400/fff/000?text=Talakaveri', latitude: 12.3833, longitude: 75.4833 },
                { id: 'ka15', name: 'Shivanasamudra Falls', city: 'Mandya', image: 'https://placehold.co/600x400/111/fff?text=Shivanasamudra', latitude: 12.2833, longitude: 77.1667 }
            ]
        }
    },
    {
        state: "Kerala",
        description: "God's Own Country, famous for its serene backwaters, lush greenery, and tranquil beaches.",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=500&q=80",
        places: {
            famous: [
                { id: 'kl01', name: 'Alleppey Backwaters', city: 'Alappuzha', image: 'https://images.unsplash.com/photo-1593693397640-0521a0368b13?w=500&q=80', latitude: 9.4981, longitude: 76.3388 },
                { id: 'kl02', name: 'Munnar', city: 'Munnar', image: 'https://placehold.co/600x400/333/fff?text=Munnar', latitude: 10.0889, longitude: 77.0595 },
                { id: 'kl03', name: 'Kochi', city: 'Kochi', image: 'https://placehold.co/600x400/444/fff?text=Kochi', latitude: 9.9312, longitude: 76.2673 },
                { id: 'kl04', name: 'Thekkady', city: 'Thekkady', image: 'https://placehold.co/600x400/555/fff?text=Thekkady', latitude: 9.6033, longitude: 77.1733 },
                { id: 'kl05', name: 'Varkala Beach', city: 'Varkala', image: 'https://placehold.co/600x400/666/fff?text=Varkala', latitude: 8.7378, longitude: 76.7028 },
                { id: 'kl06', name: 'Kovalam', city: 'Kovalam', image: 'https://placehold.co/600x400/777/fff?text=Kovalam', latitude: 8.4021, longitude: 76.9784 },
                { id: 'kl07', name: 'Wayanad', city: 'Wayanad', image: 'https://images.unsplash.com/photo-1622902046583-83801f5f297a?w=500&q=80', latitude: 11.6854, longitude: 76.1320 },
                { id: 'kl08', name: 'Athirappilly Falls', city: 'Thrissur', image: 'https://placehold.co/600x400/999/fff?text=Athirappilly', latitude: 10.2847, longitude: 76.5681 }
            ],
            hidden: [
                { id: 'kl09', name: 'Marari Beach', city: 'Mararikulam', image: 'https://placehold.co/600x400/aaa/fff?text=Marari+Beach', latitude: 9.6000, longitude: 76.3167 },
                { id: 'kl10', name: 'Poovar Island', city: 'Thiruvananthapuram', image: 'https://placehold.co/600x400/bbb/fff?text=Poovar+Island', latitude: 8.3167, longitude: 77.0833 },
                { id: 'kl11', name: 'Vagamon', city: 'Idukki', image: 'https://placehold.co/600x400/ccc/fff?text=Vagamon', latitude: 9.6833, longitude: 76.9000 },
                { id: 'kl12', name: 'Silent Valley National Park', city: 'Palakkad', image: 'https://placehold.co/600x400/ddd/fff?text=Silent+Valley', latitude: 11.0833, longitude: 76.4500 },
                { id: 'kl13', name: 'Bekal Fort', city: 'Kasaragod', image: 'https://placehold.co/600x400/eee/fff?text=Bekal+Fort', latitude: 12.3922, longitude: 75.0322 },
                { id: 'kl14', name: 'Edakkal Caves', city: 'Wayanad', image: 'https://placehold.co/600x400/fff/000?text=Edakkal+Caves', latitude: 11.6167, longitude: 76.2333 },
                { id: 'kl15', name: 'Thirunelli Temple', city: 'Wayanad', image: 'https://placehold.co/600x400/111/fff?text=Thirunelli', latitude: 11.8833, longitude: 76.0167 }
            ]
        }
    },
    {
        state: "Madhya Pradesh",
        description: "The 'Heart of India', boasting ancient temples, wildlife sanctuaries, and historical forts.",
        image: "https://images.lonelyplanetitalia.it/static/places/madhya-pradesh-4587.jpg?q=80&p=slider&s=9b486529d774e7f491529b73bbbc93c4",
        places: {
            famous: [
                { id: 'mp01', name: 'Khajuraho Temples', city: 'Khajuraho', image: 'https://images.unsplash.com/photo-1580747440373-3658a01103a8?w=500&q=80', latitude: 24.8329, longitude: 79.9320 },
                { id: 'mp02', name: 'Sanchi Stupa', city: 'Sanchi', image: 'https://placehold.co/600x400/333/fff?text=Sanchi+Stupa', latitude: 23.4792, longitude: 77.7397 },
                { id: 'mp03', name: 'Gwalior Fort', city: 'Gwalior', image: 'https://placehold.co/600x400/444/fff?text=Gwalior+Fort', latitude: 26.2300, longitude: 78.1689 },
                { id: 'mp04', name: 'Bandhavgarh National Park', city: 'Umaria', image: 'https://placehold.co/600x400/555/fff?text=Bandhavgarh', latitude: 23.7167, longitude: 81.0167 },
                { id: 'mp05', name: 'Pachmarhi', city: 'Hoshangabad', image: 'https://placehold.co/600x400/666/fff?text=Pachmarhi', latitude: 22.4667, longitude: 78.4333 },
                { id: 'mp06', name: 'Kanha National Park', city: 'Mandla', image: 'https://placehold.co/600x400/777/fff?text=Kanha+Park', latitude: 22.3333, longitude: 80.6333 },
                { id: 'mp07', name: 'Ujjain', city: 'Ujjain', image: 'https://placehold.co/600x400/888/fff?text=Ujjain', latitude: 23.1765, longitude: 75.7885 },
                { id: 'mp08', name: 'Orchha', city: 'Niwari', image: 'https://placehold.co/600x400/999/fff?text=Orchha', latitude: 25.3500, longitude: 78.6333 }
            ],
            hidden: [
                { id: 'mp09', name: 'Bhimbetka Rock Shelters', city: 'Bhojpur', image: 'https://placehold.co/600x400/777/fff?text=Bhimbetka', latitude: 22.9239, longitude: 77.5936 },
                { id: 'mp10', name: 'Mandu', city: 'Dhar', image: 'https://placehold.co/600x400/aaa/fff?text=Mandu', latitude: 22.3333, longitude: 75.4000 },
                { id: 'mp11', name: 'Chanderi', city: 'Ashoknagar', image: 'https://placehold.co/600x400/bbb/fff?text=Chanderi', latitude: 24.7167, longitude: 78.1333 },
                { id: 'mp12', name: 'Amarkantak', city: 'Anuppur', image: 'https://placehold.co/600x400/ccc/fff?text=Amarkantak', latitude: 22.6667, longitude: 81.7500 },
                { id: 'mp13', name: 'Patalpani Falls', city: 'Indore', image: 'https://placehold.co/600x400/ddd/fff?text=Patalpani+Falls', latitude: 22.5000, longitude: 75.8000 },
                { id: 'mp14', name: 'Ken Gharial Sanctuary', city: 'Chhatarpur', image: 'https://placehold.co/600x400/eee/fff?text=Ken+Sanctuary', latitude: 24.8167, longitude: 80.1333 },
                { id: 'mp15', name: 'Bateshwar Temples', city: 'Morena', image: 'https://placehold.co/600x400/fff/000?text=Bateshwar', latitude: 26.4333, longitude: 78.1833 }
            ]
        }
    },
    {
        state: "Maharashtra",
        description: "Home to Bollywood, ancient caves, and bustling cities, offering a diverse cultural experience.",
        image: "http://www.trawell.in/images/pics/maharashtra_best_main.jpg",
        places: {
            famous: [
                { id: 'mh01', name: 'Gateway of India', city: 'Mumbai', image: 'https://images.unsplash.com/photo-1562972591-b643a1138711?w=500&q=80', latitude: 18.9220, longitude: 72.8347 },
                { id: 'mh02', name: 'Ajanta & Ellora Caves', city: 'Aurangabad', image: 'https://placehold.co/600x400/333/fff?text=Ajanta+Ellora', latitude: 20.5522, longitude: 75.7033 },
                { id: 'mh03', name: 'Shirdi', city: 'Ahmednagar', image: 'https://placehold.co/600x400/444/fff?text=Shirdi', latitude: 19.7669, longitude: 74.4758 },
                { id: 'mh04', name: 'Lonavala', city: 'Pune', image: 'https://placehold.co/600x400/555/fff?text=Lonavala', latitude: 18.7500, longitude: 73.4167 },
                { id: 'mh05', name: 'Mahabaleshwar', city: 'Satara', image: 'https://placehold.co/600x400/666/fff?text=Mahabaleshwar', latitude: 17.9333, longitude: 73.6667 },
                { id: 'mh06', name: 'Nashik', city: 'Nashik', image: 'https://placehold.co/600x400/777/fff?text=Nashik', latitude: 20.0000, longitude: 73.7833 },
                { id: 'mh07', name: 'Pune', city: 'Pune', image: 'https://placehold.co/600x400/888/fff?text=Pune', latitude: 18.5204, longitude: 73.8567 },
                { id: 'mh08', name: 'Tadoba National Park', city: 'Chandrapur', image: 'https://placehold.co/600x400/999/fff?text=Tadoba+Park', latitude: 20.3333, longitude: 79.3333 }
            ],
            hidden: [
                { id: 'mh09', name: 'Lonar Crater Lake', city: 'Buldhana', image: 'https://placehold.co/600x400/888/fff?text=Lonar+Crater', latitude: 19.9767, longitude: 76.5083 },
                { id: 'mh10', name: 'Amboli', city: 'Sindhudurg', image: 'https://placehold.co/600x400/aaa/fff?text=Amboli', latitude: 15.9667, longitude: 73.9833 },
                { id: 'mh11', name: 'Kaas Plateau', city: 'Satara', image: 'https://placehold.co/600x400/bbb/fff?text=Kaas+Plateau', latitude: 17.7167, longitude: 73.8167 },
                { id: 'mh12', name: 'Tarkarli', city: 'Sindhudurg', image: 'https://placehold.co/600x400/ccc/fff?text=Tarkarli', latitude: 16.0333, longitude: 73.4833 },
                { id: 'mh13', name: 'Bhandardara', city: 'Ahmednagar', image: 'https://placehold.co/600x400/ddd/fff?text=Bhandardara', latitude: 19.5333, longitude: 73.7667 },
                { id: 'mh14', name: 'Malshej Ghat', city: 'Pune', image: 'https://placehold.co/600x400/eee/fff?text=Malshej+Ghat', latitude: 19.3333, longitude: 73.7833 },
                { id: 'mh15', name: 'Chikhaldara', city: 'Amravati', image: 'https://placehold.co/600x400/fff/000?text=Chikhaldara', latitude: 21.4000, longitude: 77.3333 }
            ]
        }
    },
    {
        state: "Manipur",
        description: "The 'Jewel of India', a land of gentle people, floating islands, and classical dance.",
        image: "https://www.adequatetravel.com/blog/wp-content/uploads/2021/03/FI-Manipur-HS-989x500.jpg",
        places: {
            famous: [
                { id: 'mn01', name: 'Loktak Lake', city: 'Bishnupur', image: 'https://placehold.co/600x400/999/fff?text=Loktak+Lake', latitude: 24.5333, longitude: 93.7833 },
                { id: 'mn02', name: 'Imphal', city: 'Imphal', image: 'https://placehold.co/600x400/aaa/fff?text=Imphal', latitude: 24.8170, longitude: 93.9368 },
                { id: 'mn03', name: 'Kangla Fort', city: 'Imphal', image: 'https://placehold.co/600x400/bbb/fff?text=Kangla+Fort', latitude: 24.8106, longitude: 93.9431 },
                { id: 'mn04', name: 'Keibul Lamjao National Park', city: 'Bishnupur', image: 'https://placehold.co/600x400/ccc/fff?text=Keibul+Lamjao', latitude: 24.4833, longitude: 93.7667 },
                { id: 'mn05', name: 'Ukhrul', city: 'Ukhrul', image: 'https://placehold.co/600x400/ddd/fff?text=Ukhrul', latitude: 25.1167, longitude: 94.3667 },
                { id: 'mn06', name: 'Andro', city: 'Imphal East', image: 'https://placehold.co/600x400/eee/fff?text=Andro', latitude: 24.7833, longitude: 94.1333 },
                { id: 'mn07', name: 'Moreh', city: 'Tengnoupal', image: 'https://placehold.co/600x400/fff/000?text=Moreh', latitude: 24.2500, longitude: 94.3167 },
                { id: 'mn08', name: 'Shri Govindajee Temple', city: 'Imphal', image: 'https://placehold.co/600x400/111/fff?text=Govindajee', latitude: 24.8094, longitude: 93.9458 }
            ],
            hidden: [
                { id: 'mn09', name: 'Dzukou Valley', city: 'Senapati', image: 'https://images.unsplash.com/photo-1580747440373-3658a01103a8?w=500&q=80', latitude: 25.5667, longitude: 94.0167 },
                { id: 'mn10', name: 'Leimaram Waterfall', city: 'Bishnupur', image: 'https://placehold.co/600x400/222/fff?text=Leimaram+Falls', latitude: 24.6833, longitude: 93.8167 },
                { id: 'mn11', name: 'Tharon Cave', city: 'Tamenglong', image: 'https://placehold.co/600x400/333/fff?text=Tharon+Cave', latitude: 24.9833, longitude: 93.5833 },
                { id: 'mn12', name: 'Singda Dam', city: 'Imphal West', image: 'https://placehold.co/600x400/444/fff?text=Singda+Dam', latitude: 24.8833, longitude: 93.8167 },
                { id: 'mn13', name: 'Khongjom War Memorial', city: 'Thoubal', image: 'https://placehold.co/600x400/555/fff?text=Khongjom', latitude: 24.6167, longitude: 93.9833 },
                { id: 'mn14', name: 'Waithou Lake', city: 'Thoubal', image: 'https://placehold.co/600x400/666/fff?text=Waithou+Lake', latitude: 24.6500, longitude: 93.9833 },
                { id: 'mn15', name: 'Buning Meadow', city: 'Tamenglong', image: 'https://placehold.co/600x400/777/fff?text=Buning+Meadow', latitude: 25.1333, longitude: 93.6333 }
            ]
        }
    },
    {
        state: "Meghalaya",
        description: "The 'Abode of Clouds', known for its living root bridges, stunning waterfalls, and lush landscapes.",
        image: "https://travelmelodies.com/wp-content/uploads/2020/06/travel-melodies-nohkalikai-falls-meghalaya-india-asia.jpg",
        places: {
            famous: [
                { id: 'ml01', name: 'Living Root Bridges', city: 'Cherrapunji', image: 'https://images.unsplash.com/photo-1605252874838-c623954375a3?w=500&q=80', latitude: 25.2742, longitude: 91.7308 },
                { id: 'ml02', name: 'Shillong', city: 'Shillong', image: 'https://placehold.co/600x400/333/fff?text=Shillong', latitude: 25.5788, longitude: 91.8933 },
                { id: 'ml03', name: 'Cherrapunji', city: 'Cherrapunji', image: 'https://placehold.co/600x400/444/fff?text=Cherrapunji', latitude: 25.3000, longitude: 91.7000 },
                { id: 'ml04', name: 'Mawlynnong', city: 'East Khasi Hills', image: 'https://placehold.co/600x400/555/fff?text=Mawlynnong', latitude: 25.2000, longitude: 91.9167 },
                { id: 'ml05', name: 'Nohkalikai Falls', city: 'Cherrapunji', image: 'https://placehold.co/600x400/666/fff?text=Nohkalikai', latitude: 25.2833, longitude: 91.6833 },
                { id: 'ml06', name: 'Umiam Lake', city: 'Ri Bhoi', image: 'https://placehold.co/600x400/777/fff?text=Umiam+Lake', latitude: 25.6667, longitude: 91.8833 },
                { id: 'ml07', name: 'Mawsmai Cave', city: 'Cherrapunji', image: 'https://placehold.co/600x400/888/fff?text=Mawsmai+Cave', latitude: 25.2500, longitude: 91.7167 },
                { id: 'ml08', name: 'Elephant Falls', city: 'Shillong', image: 'https://placehold.co/600x400/999/fff?text=Elephant+Falls', latitude: 25.5333, longitude: 91.8167 }
            ],
            hidden: [
                { id: 'ml09', name: 'Dawki River', city: 'Dawki', image: 'https://images.unsplash.com/photo-1617699368032-53229a4b0b12?w=500&q=80', latitude: 25.1833, longitude: 92.0167 },
                { id: 'ml10', name: 'Mawphlang Sacred Forest', city: 'East Khasi Hills', image: 'https://placehold.co/600x400/aaa/fff?text=Mawphlang', latitude: 25.4500, longitude: 91.7500 },
                { id: 'ml11', name: 'Laitlum Canyons', city: 'Shillong', image: 'https://placehold.co/600x400/bbb/fff?text=Laitlum', latitude: 25.5167, longitude: 91.9500 },
                { id: 'ml12', name: 'Krang Suri Falls', city: 'Jowai', image: 'https://placehold.co/600x400/ccc/fff?text=Krang+Suri', latitude: 25.4167, longitude: 92.2167 },
                { id: 'ml13', name: 'Nongkhnum Island', city: 'West Khasi Hills', image: 'https://placehold.co/600x400/ddd/fff?text=Nongkhnum', latitude: 25.6333, longitude: 91.2833 },
                { id: 'ml14', name: 'Balpakram National Park', city: 'South Garo Hills', image: 'https://placehold.co/600x400/eee/fff?text=Balpakram', latitude: 25.2833, longitude: 90.8500 },
                { id: 'ml15', name: 'Siju Caves', city: 'South Garo Hills', image: 'https://placehold.co/600x400/fff/000?text=Siju+Caves', latitude: 25.3500, longitude: 90.6833 }
            ]
        }
    },
    {
        state: "Mizoram",
        description: "A land of rolling hills and vibrant tribes, offering breathtaking views and a peaceful atmosphere.",
        image: "https://i.pinimg.com/originals/f8/47/8e/f8478e755972e15b512912abf65a7407.jpg",
        places: {
            famous: [
                { id: 'mz01', name: 'Vantawng Falls', city: 'Serchhip', image: 'https://placehold.co/600x400/aaa/fff?text=Vantawng+Falls', latitude: 23.3333, longitude: 92.8333 },
                { id: 'mz02', name: 'Aizawl', city: 'Aizawl', image: 'https://placehold.co/600x400/bbb/fff?text=Aizawl', latitude: 23.7271, longitude: 92.7176 },
                { id: 'mz03', name: 'Lunglei', city: 'Lunglei', image: 'https://placehold.co/600x400/ccc/fff?text=Lunglei', latitude: 22.8833, longitude: 92.7333 },
                { id: 'mz04', name: 'Champhai', city: 'Champhai', image: 'https://placehold.co/600x400/ddd/fff?text=Champhai', latitude: 23.4500, longitude: 93.3167 },
                { id: 'mz05', name: 'Tamdil Lake', city: 'Aizawl', image: 'https://placehold.co/600x400/eee/fff?text=Tamdil+Lake', latitude: 23.7167, longitude: 92.8833 },
                { id: 'mz06', name: 'Phawngpui National Park', city: 'Lawngtlai', image: 'https://placehold.co/600x400/fff/000?text=Phawngpui', latitude: 22.6500, longitude: 93.0333 },
                { id: 'mz07', name: 'Reiek Tlang', city: 'Aizawl', image: 'https://placehold.co/600x400/bbb/fff?text=Reiek+Tlang', latitude: 23.6833, longitude: 92.6167 },
                { id: 'mz08', name: 'Hmuifang Tlang', city: 'Aizawl', image: 'https://placehold.co/600x400/111/fff?text=Hmuifang', latitude: 23.4167, longitude: 92.7000 }
            ],
            hidden: [
                { id: 'mz09', name: 'Palak Dil', city: 'Saiha', image: 'https://placehold.co/600x400/222/fff?text=Palak+Dil', latitude: 22.2833, longitude: 92.9000 },
                { id: 'mz10', name: 'Murlen National Park', city: 'Champhai', image: 'https://placehold.co/600x400/333/fff?text=Murlen+Park', latitude: 23.6333, longitude: 92.2667 },
                { id: 'mz11', name: 'Dampa Tiger Reserve', city: 'Mamit', image: 'https://placehold.co/600x400/444/fff?text=Dampa+Reserve', latitude: 23.6500, longitude: 92.4000 },
                { id: 'mz12', name: 'Khawnglung Wildlife Sanctuary', city: 'Lunglei', image: 'https://placehold.co/600x400/555/fff?text=Khawnglung', latitude: 22.8667, longitude: 92.8333 },
                { id: 'mz13', name: 'Thenzawl', city: 'Serchhip', image: 'https://placehold.co/600x400/666/fff?text=Thenzawl', latitude: 23.3167, longitude: 92.7500 },
                { id: 'mz14', name: 'Falkawn Village', city: 'Aizawl', image: 'https://placehold.co/600x400/777/fff?text=Falkawn+Village', latitude: 23.5167, longitude: 92.6833 },
                { id: 'mz15', name: 'Tualchang', city: 'Aizawl', image: 'https://placehold.co/600x400/888/fff?text=Tualchang', latitude: 23.6000, longitude: 92.9333 }
            ]
        }
    },
    {
        state: "Nagaland",
        description: "The 'Land of Festivals', home to diverse indigenous tribes and the famous Hornbill Festival.",
        image: "https://www.tripsavvy.com/thmb/ilPR342Xgwo2t4GNqEiOX-GIqoc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-529838962-597600ad685fbe0011d72b7d.jpg",
        places: {
            famous: [
                { id: 'nl01', name: 'Dzukou Valley', city: 'Kohima', image: 'https://images.unsplash.com/photo-1580747440373-3658a01103a8?w=500&q=80', latitude: 25.5667, longitude: 94.0167 },
                { id: 'nl02', name: 'Kohima', city: 'Kohima', image: 'https://placehold.co/600x400/ddd/fff?text=Kohima', latitude: 25.6747, longitude: 94.1100 },
                { id: 'nl03', name: 'Dimapur', city: 'Dimapur', image: 'https://placehold.co/600x400/eee/fff?text=Dimapur', latitude: 25.9063, longitude: 93.7328 },
                { id: 'nl04', name: 'Mokokchung', city: 'Mokokchung', image: 'https://placehold.co/600x400/fff/000?text=Mokokchung', latitude: 26.3333, longitude: 94.5333 },
                { id: 'nl05', name: 'Wokha', city: 'Wokha', image: 'https://placehold.co/600x400/111/fff?text=Wokha', latitude: 26.1000, longitude: 94.2667 },
                { id: 'nl06', name: 'Mon', city: 'Mon', image: 'https://placehold.co/600x400/222/fff?text=Mon', latitude: 26.7500, longitude: 95.1000 },
                { id: 'nl07', name: 'Phek', city: 'Phek', image: 'https://placehold.co/600x400/333/fff?text=Phek', latitude: 25.6667, longitude: 94.5000 },
                { id: 'nl08', name: 'Tuensang', city: 'Tuensang', image: 'https://placehold.co/600x400/444/fff?text=Tuensang', latitude: 26.2667, longitude: 94.8167 }
            ],
            hidden: [
                { id: 'nl09', name: 'Longwa Village', city: 'Mon', image: 'https://placehold.co/600x400/ddd/fff?text=Longwa+Village', latitude: 26.6833, longitude: 95.3167 },
                { id: 'nl10', name: 'Khonoma Village', city: 'Kohima', image: 'https://placehold.co/600x400/555/fff?text=Khonoma', latitude: 25.6667, longitude: 94.0000 },
                { id: 'nl11', name: 'Japfu Peak', city: 'Kohima', image: 'https://placehold.co/600x400/666/fff?text=Japfu+Peak', latitude: 25.5833, longitude: 94.0167 },
                { id: 'nl12', name: 'Shilloi Lake', city: 'Phek', image: 'https://placehold.co/600x400/777/fff?text=Shilloi+Lake', latitude: 25.5667, longitude: 94.7500 },
                { id: 'nl13', name: 'Ntangki National Park', city: 'Peren', image: 'https://placehold.co/600x400/888/fff?text=Ntangki+Park', latitude: 25.7500, longitude: 93.5333 },
                { id: 'nl14', name: 'Touphema Village', city: 'Kohima', image: 'https://placehold.co/600x400/999/fff?text=Touphema', latitude: 25.8667, longitude: 94.1333 },
                { id: 'nl15', name: 'Meluri', city: 'Phek', image: 'https://placehold.co/600x400/aaa/fff?text=Meluri', latitude: 25.7000, longitude: 94.6167 }
            ]
        }
    },
    {
        state: "Odisha",
        description: "The 'Soul of India', known for its ancient temples, classical dance, and serene beaches.",
        image: "https://www.gujarattourism.com/content/dam/gujrattourism/images/religious-sites/somnath-temple/Somnath-Temple-Thumbnail.jpg",
        places: {
            famous: [
                { id: 'od01', name: 'Konark Sun Temple', city: 'Konark', image: 'https://images.unsplash.com/photo-1580747440373-3658a01103a8?w=500&q=80', latitude: 19.8876, longitude: 86.0945 },
                { id: 'od02', name: 'Puri', city: 'Puri', image: 'https://placehold.co/600x400/eee/fff?text=Puri', latitude: 19.8135, longitude: 85.8312 },
                { id: 'od03', name: 'Bhubaneswar', city: 'Bhubaneswar', image: 'https://placehold.co/600x400/fff/000?text=Bhubaneswar', latitude: 20.2961, longitude: 85.8245 },
                { id: 'od04', name: 'Chilika Lake', city: 'Puri', image: 'https://placehold.co/600x400/eee/fff?text=Chilika+Lake', latitude: 19.7333, longitude: 85.3333 },
                { id: 'od05', name: 'Cuttack', city: 'Cuttack', image: 'https://placehold.co/600x400/111/fff?text=Cuttack', latitude: 20.4625, longitude: 85.8830 },
                { id: 'od06', name: 'Simlipal National Park', city: 'Mayurbhanj', image: 'https://placehold.co/600x400/222/fff?text=Simlipal', latitude: 21.9333, longitude: 86.3833 },
                { id: 'od07', name: 'Gopalpur', city: 'Ganjam', image: 'https://placehold.co/600x400/333/fff?text=Gopalpur', latitude: 19.2667, longitude: 84.9167 },
                { id: 'od08', name: 'Ratnagiri', city: 'Jajpur', image: 'https://placehold.co/600x400/444/fff?text=Ratnagiri', latitude: 20.6500, longitude: 86.3333 }
            ],
            hidden: [
                { id: 'od09', name: 'Satkosia Tiger Reserve', city: 'Angul', image: 'https://placehold.co/600x400/555/fff?text=Satkosia', latitude: 20.5833, longitude: 84.7500 },
                { id: 'od10', name: 'Debrigarh Wildlife Sanctuary', city: 'Bargarh', image: 'https://placehold.co/600x400/666/fff?text=Debrigarh', latitude: 21.4333, longitude: 83.5833 },
                { id: 'od11', name: 'Daringbadi', city: 'Kandhamal', image: 'https://placehold.co/600x400/777/fff?text=Daringbadi', latitude: 20.2500, longitude: 84.1333 },
                { id: 'od12', name: 'Chandrabhaga Beach', city: 'Konark', image: 'https://placehold.co/600x400/888/fff?text=Chandrabhaga', latitude: 19.8667, longitude: 86.1000 },
                { id: 'od13', name: 'Talasari Beach', city: 'Balasore', image: 'https://placehold.co/600x400/999/fff?text=Talasari', latitude: 21.6000, longitude: 87.4500 },
                { id: 'od14', name: 'Atri Hot Springs', city: 'Khordha', image: 'https://placehold.co/600x400/aaa/fff?text=Atri', latitude: 20.2833, longitude: 85.5833 },
                { id: 'od15', name: 'Harishankar Temple', city: 'Balangir', image: 'https://placehold.co/600x400/bbb/fff?text=Harishankar', latitude: 20.8667, longitude: 82.8667 }
            ]
        }
    },
    {
        state: "Punjab",
        description: "The 'Land of Five Rivers', known for its vibrant culture, delicious food, and the Golden Temple.",
        image: "https://www.holidify.com/images/bgImages/PUNJAB.jpg",
        places: {
            famous: [
                { id: 'pb01', name: 'Golden Temple', city: 'Amritsar', image: 'https://images.unsplash.com/photo-1587904379367-a456338d3864?w=500&q=80', latitude: 31.6200, longitude: 74.8765 },
                { id: 'pb02', name: 'Wagah Border', city: 'Amritsar', image: 'https://placehold.co/600x400/fff/000?text=Wagah+Border', latitude: 31.6050, longitude: 74.5719 },
                { id: 'pb03', name: 'Jallianwala Bagh', city: 'Amritsar', image: 'https://placehold.co/600x400/111/fff?text=Jallianwala', latitude: 31.6208, longitude: 74.8800 },
                { id: 'pb04', name: 'Chandigarh', city: 'Chandigarh', image: 'https://placehold.co/600x400/222/fff?text=Chandigarh', latitude: 30.7333, longitude: 76.7794 },
                { id: 'pb05', name: 'Anandpur Sahib', city: 'Rupnagar', image: 'https://placehold.co/600x400/333/fff?text=Anandpur+Sahib', latitude: 31.2333, longitude: 76.5000 },
                { id: 'pb06', name: 'Patiala', city: 'Patiala', image: 'https://placehold.co/600x400/444/fff?text=Patiala', latitude: 30.3398, longitude: 76.3869 },
                { id: 'pb07', name: 'Ludhiana', city: 'Ludhiana', image: 'https://placehold.co/600x400/555/fff?text=Ludhiana', latitude: 30.9010, longitude: 75.8573 },
                { id: 'pb08', name: 'Jalandhar', city: 'Jalandhar', image: 'https://placehold.co/600x400/666/fff?text=Jalandhar', latitude: 31.3260, longitude: 75.5762 }
            ],
            hidden: [
                { id: 'pb09', name: 'Virasat-e-Khalsa', city: 'Anandpur Sahib', image: 'https://placehold.co/600x400/fff/000?text=Virasat-e-Khalsa', latitude: 31.2333, longitude: 76.5000 },
                { id: 'pb10', name: 'Harike Wetland', city: 'Tarn Taran Sahib', image: 'https://placehold.co/600x400/777/fff?text=Harike+Wetland', latitude: 31.1667, longitude: 74.9500 },
                { id: 'pb11', name: 'Qila Mubarak', city: 'Bathinda', image: 'https://placehold.co/600x400/888/fff?text=Qila+Mubarak', latitude: 30.2000, longitude: 74.9333 },
                { id: 'pb12', name: 'Sheesh Mahal', city: 'Patiala', image: 'https://placehold.co/600x400/999/fff?text=Sheesh+Mahal', latitude: 30.3333, longitude: 76.4000 },
                { id: 'pb13', name: 'Kanjli Wetland', city: 'Kapurthala', image: 'https://placehold.co/600x400/aaa/fff?text=Kanjli+Wetland', latitude: 31.3833, longitude: 75.3667 },
                { id: 'pb14', name: 'Nurpur Fort', city: 'Pathankot', image: 'https://placehold.co/600x400/bbb/fff?text=Nurpur+Fort', latitude: 32.3000, longitude: 75.9000 },
                { id: 'pb15', name: 'Phillaur Fort', city: 'Jalandhar', image: 'https://placehold.co/600x400/ccc/fff?text=Phillaur+Fort', latitude: 31.0167, longitude: 75.7833 }
            ]
        }
    },
    {
        state: "Rajasthan",
        description: "The Land of Kings, known for its majestic forts, vibrant culture, and vast deserts.",
        image: "https://i.pinimg.com/originals/73/77/33/7377332f12accc40d75bfac1582cb587.jpg",
        places: {
            famous: [
                { id: 'rj01', name: 'Jaipur', city: 'Jaipur', image: 'https://placehold.co/600x400/222/fff?text=Jaipur', latitude: 26.9124, longitude: 75.7873 },
                { id: 'rj02', name: 'Udaipur', city: 'Udaipur', image: 'https://placehold.co/600x400/333/fff?text=Udaipur', latitude: 24.5854, longitude: 73.7125 },
                { id: 'rj03', name: 'Jodhpur', city: 'Jodhpur', image: 'https://placehold.co/600x400/444/fff?text=Jodhpur', latitude: 26.2389, longitude: 73.0243 },
                { id: 'rj04', name: 'Jaisalmer', city: 'Jaisalmer', image: 'https://placehold.co/600x400/555/fff?text=Jaisalmer', latitude: 26.9157, longitude: 70.9083 },
                { id: 'rj05', name: 'Pushkar', city: 'Pushkar', image: 'https://placehold.co/600x400/666/fff?text=Pushkar', latitude: 26.4925, longitude: 74.5539 },
                { id: 'rj06', name: 'Mount Abu', city: 'Sirohi', image: 'https://placehold.co/600x400/777/fff?text=Mount+Abu', latitude: 24.5925, longitude: 72.7083 },
                { id: 'rj07', name: 'Ranthambore National Park', city: 'Sawai Madhopur', image: 'https://placehold.co/600x400/888/fff?text=Ranthambore', latitude: 26.0173, longitude: 76.5026 },
                { id: 'rj08', name: 'Hawa Mahal', city: 'Jaipur', image: 'https://images.unsplash.com/photo-1617541294993-94c286e0e22c?w=500&q=80', latitude: 26.9239, longitude: 75.8267 }
            ],
            hidden: [
                { id: 'rj09', name: 'Abhaneri Stepwell', city: 'Abhaneri', image: 'https://images.unsplash.com/photo-1605638531713-393149b55979?w=500&q=80', latitude: 27.0076, longitude: 76.6022 },
                { id: 'rj10', name: 'Bundi', city: 'Bundi', image: 'https://placehold.co/600x400/aaa/fff?text=Bundi', latitude: 25.4417, longitude: 75.6417 },
                { id: 'rj11', name: 'Mandawa', city: 'Jhunjhunu', image: 'https://placehold.co/600x400/bbb/fff?text=Mandawa', latitude: 28.0500, longitude: 75.1500 },
                { id: 'rj12', name: 'Kumbhalgarh Fort', city: 'Rajsamand', image: 'https://placehold.co/600x400/ccc/fff?text=Kumbhalgarh', latitude: 25.1500, longitude: 73.5833 },
                { id: 'rj13', name: 'Osian', city: 'Jodhpur', image: 'https://placehold.co/600x400/ddd/fff?text=Osian', latitude: 26.7333, longitude: 72.9000 },
                { id: 'rj14', name: 'Jawai Leopard Camp', city: 'Pali', image: 'https://placehold.co/600x400/eee/fff?text=Jawai', latitude: 25.1167, longitude: 73.1500 },
                { id: 'rj15', name: 'Barmer', city: 'Barmer', image: 'https://placehold.co/600x400/fff/000?text=Barmer', latitude: 25.7500, longitude: 71.3833 }
            ]
        }
    },
    {
        state: "Sikkim",
        description: "A jewel of the Himalayas, offering breathtaking views, serene monasteries, and pristine alpine lakes.",
        image: "https://www.travelholicq.com/wp-content/uploads/2019/12/Charming-Lakes-That-You-Must-Visit-In-Sikkim.jpg",
        places: {
            famous: [
                { id: 'sk01', name: 'Gangtok', city: 'Gangtok', image: 'https://placehold.co/600x400/222/fff?text=Gangtok', latitude: 27.3389, longitude: 88.6065 },
                { id: 'sk02', name: 'Tsomgo Lake', city: 'Gangtok', image: 'https://images.unsplash.com/photo-1604631777496-26b69a2f5589?w=500&q=80', latitude: 27.3747, longitude: 88.7618 },
                { id: 'sk03', name: 'Nathula Pass', city: 'East Sikkim', image: 'https://placehold.co/600x400/444/fff?text=Nathula+Pass', latitude: 27.3866, longitude: 88.8309 },
                { id: 'sk04', name: 'Pelling', city: 'West Sikkim', image: 'https://placehold.co/600x400/555/fff?text=Pelling', latitude: 27.3167, longitude: 88.2333 },
                { id: 'sk05', name: 'Lachung', city: 'North Sikkim', image: 'https://placehold.co/600x400/666/fff?text=Lachung', latitude: 27.6833, longitude: 88.7500 },
                { id: 'sk06', name: 'Yumthang Valley', city: 'North Sikkim', image: 'https://placehold.co/600x400/777/fff?text=Yumthang', latitude: 27.8333, longitude: 88.6667 },
                { id: 'sk07', name: 'Rumtek Monastery', city: 'Gangtok', image: 'https://placehold.co/600x400/888/fff?text=Rumtek', latitude: 27.2917, longitude: 88.5833 },
                { id: 'sk08', name: 'Ravangla', city: 'South Sikkim', image: 'https://placehold.co/600x400/999/fff?text=Ravangla', latitude: 27.3000, longitude: 88.3667 }
            ],
            hidden: [
                { id: 'sk09', name: 'Gurudongmar Lake', city: 'North Sikkim', image: 'https://images.unsplash.com/photo-1654483433959-a2e63f5b199d?w=500&q=80', latitude: 28.0167, longitude: 88.7167 },
                { id: 'sk10', name: 'Zuluk', city: 'East Sikkim', image: 'https://placehold.co/600x400/aaa/fff?text=Zuluk', latitude: 27.2500, longitude: 88.7833 },
                { id: 'sk11', name: 'Yuksom', city: 'West Sikkim', image: 'https://placehold.co/600x400/bbb/fff?text=Yuksom', latitude: 27.3667, longitude: 88.2167 },
                { id: 'sk12', name: 'Namchi', city: 'South Sikkim', image: 'https://placehold.co/600x400/ccc/fff?text=Namchi', latitude: 27.1667, longitude: 88.3500 },
                { id: 'sk13', name: 'Khangchendzonga National Park', city: 'North Sikkim', image: 'https://placehold.co/600x400/ddd/fff?text=Khangchendzonga', latitude: 27.6667, longitude: 88.3333 },
                { id: 'sk14', name: 'Goecha La', city: 'West Sikkim', image: 'https://placehold.co/600x400/eee/fff?text=Goecha+La', latitude: 27.6167, longitude: 88.2000 },
                { id: 'sk15', name: 'Borong', city: 'South Sikkim', image: 'https://placehold.co/600x400/fff/000?text=Borong', latitude: 27.2167, longitude: 88.4167 }
            ]
        }
    },
    {
        state: "Tamil Nadu",
        description: "The 'Land of Temples', rich in Dravidian culture, classical arts, and ancient architecture.",
        image: "https://blogs.revv.co.in/blogs/wp-content/uploads/2020/05/meenakshi-temple-in-Madurai.jpg",
        places: {
            famous: [
                { id: 'tn01', name: 'Chennai', city: 'Chennai', image: 'https://placehold.co/600x400/222/fff?text=Chennai', latitude: 13.0827, longitude: 80.2707 },
                { id: 'tn02', name: 'Madurai', city: 'Madurai', image: 'https://placehold.co/600x400/333/fff?text=Madurai', latitude: 9.9252, longitude: 78.1198 },
                { id: 'tn03', name: 'Kanyakumari', city: 'Kanyakumari', image: 'https://placehold.co/600x400/444/fff?text=Kanyakumari', latitude: 8.0883, longitude: 77.5385 },
                { id: 'tn04', name: 'Ooty', city: 'Nilgiris', image: 'https://placehold.co/600x400/555/fff?text=Ooty', latitude: 11.4100, longitude: 76.6950 },
                { id: 'tn05', name: 'Kodaikanal', city: 'Dindigul', image: 'https://placehold.co/600x400/666/fff?text=Kodaikanal', latitude: 10.2381, longitude: 77.4892 },
                { id: 'tn06', name: 'Rameswaram', city: 'Ramanathapuram', image: 'https://placehold.co/600x400/777/fff?text=Rameswaram', latitude: 9.2876, longitude: 79.3129 },
                { id: 'tn07', name: 'Mahabalipuram', city: 'Chengalpattu', image: 'https://placehold.co/600x400/888/fff?text=Mahabalipuram', latitude: 12.6269, longitude: 80.1927 },
                { id: 'tn08', name: 'Thanjavur', city: 'Thanjavur', image: 'https://placehold.co/600x400/999/fff?text=Thanjavur', latitude: 10.7870, longitude: 79.1378 }
            ],
            hidden: [
                { id: 'tn09', name: 'Dhanushkodi', city: 'Rameswaram', image: 'https://images.unsplash.com/photo-1614983643442-749375b4cf4f?w=500&q=80', latitude: 9.1539, longitude: 79.4319 },
                { id: 'tn10', name: 'Yercaud', city: 'Salem', image: 'https://placehold.co/600x400/aaa/fff?text=Yercaud', latitude: 11.7783, longitude: 78.2099 },
                { id: 'tn11', name: 'Valparai', city: 'Coimbatore', image: 'https://placehold.co/600x400/bbb/fff?text=Valparai', latitude: 10.3667, longitude: 76.9667 },
                { id: 'tn12', name: 'Chettinad', city: 'Sivaganga', image: 'https://placehold.co/600x400/ccc/fff?text=Chettinad', latitude: 10.1667, longitude: 78.7833 },
                { id: 'tn13', name: 'Kolli Hills', city: 'Namakkal', image: 'https://placehold.co/600x400/ddd/fff?text=Kolli+Hills', latitude: 11.2500, longitude: 78.3333 },
                { id: 'tn14', name: 'Pichavaram Mangrove Forest', city: 'Cuddalore', image: 'https://placehold.co/600x400/eee/fff?text=Pichavaram', latitude: 11.4333, longitude: 79.7833 },
                { id: 'tn15', name: 'Tranquebar', city: 'Nagapattinam', image: 'https://placehold.co/600x400/fff/000?text=Tranquebar', latitude: 11.0333, longitude: 79.8500 }
            ]
        }
    },
    {
        state: "Telangana",
        description: "A blend of ancient heritage and modern dynamism, home to historic landmarks and a thriving IT sector.",
        image: "https://www.treebo.com/blog/wp-content/uploads/2022/10/Blog-Header-2.jpg",
        places: {
            famous: [
                { id: 'ts01', name: 'Charminar', city: 'Hyderabad', image: 'https://images.unsplash.com/photo-1598122421111-8f59e0a0300b?w=500&q=80', latitude: 17.3616, longitude: 78.4747 },
                { id: 'ts02', name: 'Golconda Fort', city: 'Hyderabad', image: 'https://placehold.co/600x400/333/fff?text=Golconda+Fort', latitude: 17.3833, longitude: 78.4011 },
                { id: 'ts03', name: 'Warangal Fort', city: 'Warangal', image: 'https://placehold.co/600x400/333/fff?text=Warangal+Fort', latitude: 17.9500, longitude: 79.6000 },
                { id: 'ts04', name: 'Ramoji Film City', city: 'Hyderabad', image: 'https://placehold.co/600x400/444/fff?text=Ramoji+Film+City', latitude: 17.2546, longitude: 78.6800 },
                { id: 'ts05', name: 'Nagarjuna Sagar Dam', city: 'Nalgonda', image: 'https://placehold.co/600x400/555/fff?text=Nagarjuna+Sagar', latitude: 16.5742, longitude: 79.3133 },
                { id: 'ts06', name: 'Hussain Sagar Lake', city: 'Hyderabad', image: 'https://placehold.co/600x400/666/fff?text=Hussain+Sagar', latitude: 17.4239, longitude: 78.4738 },
                { id: 'ts07', name: 'Birla Mandir', city: 'Hyderabad', image: 'https://placehold.co/600x400/777/fff?text=Birla+Mandir', latitude: 17.4062, longitude: 78.4691 },
                { id: 'ts08', name: 'Salar Jung Museum', city: 'Hyderabad', image: 'https://placehold.co/600x400/888/fff?text=Salar+Jung+Museum', latitude: 17.3713, longitude: 78.4803 }
            ],
            hidden: [
                { id: 'ts09', name: 'Kuntala Falls', city: 'Adilabad', image: 'https://placehold.co/600x400/999/fff?text=Kuntala+Falls', latitude: 19.2500, longitude: 78.5000 },
                { id: 'ts10', name: 'Bhongir Fort', city: 'Yadadri Bhuvanagiri', image: 'https://placehold.co/600x400/aaa/fff?text=Bhongir+Fort', latitude: 17.5167, longitude: 78.8833 },
                { id: 'ts11', name: 'Pakhal Lake', city: 'Warangal', image: 'https://placehold.co/600x400/bbb/fff?text=Pakhal+Lake', latitude: 17.9500, longitude: 80.0000 },
                { id: 'ts12', name: 'Medak Cathedral', city: 'Medak', image: 'https://placehold.co/600x400/ccc/fff?text=Medak+Cathedral', latitude: 18.0333, longitude: 78.2667 },
                { id: 'ts13', name: 'Pocharam Wildlife Sanctuary', city: 'Medak', image: 'https://placehold.co/600x400/ddd/fff?text=Pocharam', latitude: 18.1500, longitude: 78.2000 },
                { id: 'ts14', name: 'Alampur', city: 'Jogulamba Gadwal', image: 'https://placehold.co/600x400/eee/fff?text=Alampur', latitude: 15.8667, longitude: 78.1333 },
                { id: 'ts15', name: 'Rachakonda Fort', city: 'Nalgonda', image: 'https://placehold.co/600x400/fff/000?text=Rachakonda+Fort', latitude: 17.1833, longitude: 78.8000 }
            ]
        }
    },
    {
        state: "Tripura",
        description: "A land of majestic palaces, rock carvings, and a rich cultural heritage in the Northeast.",
        image: "http://s3.india.com/travel/wp-content/uploads/2016/01/tripura-state-museum.jpg",
        places: {
            famous: [
                { id: 'tr01', name: 'Ujjayanta Palace', city: 'Agartala', image: 'https://placehold.co/600x400/444/fff?text=Ujjayanta+Palace', latitude: 23.8373, longitude: 91.2800 },
                { id: 'tr02', name: 'Neermahal', city: 'Melaghar', image: 'https://placehold.co/600x400/555/fff?text=Neermahal', latitude: 23.4833, longitude: 91.3167 },
                { id: 'tr03', name: 'Unakoti', city: 'Kailashahar', image: 'https://placehold.co/600x400/555/fff?text=Unakoti', latitude: 24.2833, longitude: 92.0500 },
                { id: 'tr04', name: 'Tripura Sundari Temple', city: 'Udaipur', image: 'https://placehold.co/600x400/666/fff?text=Tripura+Sundari', latitude: 23.5333, longitude: 91.4833 },
                { id: 'tr05', name: 'Sepahijala Wildlife Sanctuary', city: 'Bishalgarh', image: 'https://placehold.co/600x400/777/fff?text=Sepahijala', latitude: 23.6833, longitude: 91.3000 },
                { id: 'tr06', name: 'Jampui Hills', city: 'North Tripura', image: 'https://placehold.co/600x400/888/fff?text=Jampui+Hills', latitude: 23.9500, longitude: 92.2667 },
                { id: 'tr07', name: 'Pilak', city: 'South Tripura', image: 'https://placehold.co/600x400/999/fff?text=Pilak', latitude: 23.2333, longitude: 91.5667 },
                { id: 'tr08', name: 'Dumboor Lake', city: 'Dhalai', image: 'https://placehold.co/600x400/aaa/fff?text=Dumboor+Lake', latitude: 23.6167, longitude: 91.7333 }
            ],
            hidden: [
                { id: 'tr09', name: 'Chabimura', city: 'Gomati', image: 'https://placehold.co/600x400/bbb/fff?text=Chabimura', latitude: 23.5500, longitude: 91.6667 },
                { id: 'tr10', name: 'Trishna Wildlife Sanctuary', city: 'South Tripura', image: 'https://placehold.co/600x400/ccc/fff?text=Trishna', latitude: 23.3333, longitude: 91.4667 },
                { id: 'tr11', name: 'Kamalasagar Kali Temple', city: 'Sipahijala', image: 'https://placehold.co/600x400/ddd/fff?text=Kamalasagar', latitude: 23.7167, longitude: 91.2333 },
                { id: 'tr12', name: 'Mahamuni Pagoda', city: 'South Tripura', image: 'https://placehold.co/600x400/eee/fff?text=Mahamuni', latitude: 23.1833, longitude: 91.6333 },
                { id: 'tr13', name: 'Boxanagar', city: 'Sipahijala', image: 'https://placehold.co/600x400/fff/000?text=Boxanagar', latitude: 23.6333, longitude: 91.2167 },
                { id: 'tr14', name: 'Rudrasagar Lake', city: 'Sipahijala', image: 'https://placehold.co/600x400/111/fff?text=Rudrasagar', latitude: 23.5000, longitude: 91.3167 },
                { id: 'tr15', name: 'Tepania Eco Park', city: 'Udaipur', image: 'https://placehold.co/600x400/222/fff?text=Tepania+Park', latitude: 23.5500, longitude: 91.4833 }
            ]
        }
    },
    {
        state: "Uttar Pradesh",
        description: "The heartland of India, home to ancient cities, spiritual ghats, and the iconic Taj Mahal.",
        image: "https://www.travelholicq.com/wp-content/uploads/2019/10/5ea997b76f15c4ddab81ff909c3d1a56-5.jpg",
        places: {
            famous: [
                { id: 'up01', name: 'Taj Mahal', city: 'Agra', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=500&q=80', latitude: 27.1751, longitude: 78.0421 },
                { id: 'up02', name: 'Varanasi Ghats', city: 'Varanasi', image: 'https://placehold.co/600x400/333/fff?text=Varanasi+Ghats', latitude: 25.3100, longitude: 83.0100 },
                { id: 'up03', name: 'Agra Fort', city: 'Agra', image: 'https://placehold.co/600x400/444/fff?text=Agra+Fort', latitude: 27.1795, longitude: 78.0211 },
                { id: 'up04', name: 'Fatehpur Sikri', city: 'Agra', image: 'https://placehold.co/600x400/555/fff?text=Fatehpur+Sikri', latitude: 27.0942, longitude: 77.6631 },
                { id: 'up05', name: 'Lucknow', city: 'Lucknow', image: 'https://placehold.co/600x400/666/fff?text=Lucknow', latitude: 26.8467, longitude: 80.9462 },
                { id: 'up06', name: 'Mathura', city: 'Mathura', image: 'https://placehold.co/600x400/777/fff?text=Mathura', latitude: 27.4924, longitude: 77.6737 },
                { id: 'up07', name: 'Vrindavan', city: 'Mathura', image: 'https://placehold.co/600x400/888/fff?text=Vrindavan', latitude: 27.5800, longitude: 77.7000 },
                { id: 'up08', name: 'Allahabad (Prayagraj)', city: 'Prayagraj', image: 'https://placehold.co/600x400/999/fff?text=Prayagraj', latitude: 25.4358, longitude: 81.8463 }
            ],
            hidden: [
                { id: 'up09', name: 'Sarnath', city: 'Varanasi', image: 'https://images.unsplash.com/photo-1594715543584-919421f1a546?w=500&q=80', latitude: 25.3768, longitude: 83.0227 },
                { id: 'up10', name: 'Dudhwa National Park', city: 'Lakhimpur Kheri', image: 'https://placehold.co/600x400/aaa/fff?text=Dudhwa+Park', latitude: 28.4833, longitude: 80.6500 },
                { id: 'up11', name: 'Chitrakoot', city: 'Chitrakoot', image: 'https://placehold.co/600x400/bbb/fff?text=Chitrakoot', latitude: 25.1667, longitude: 80.8667 },
                { id: 'up12', name: 'Kalinjar Fort', city: 'Banda', image: 'https://placehold.co/600x400/ccc/fff?text=Kalinjar+Fort', latitude: 25.0167, longitude: 80.4833 },
                { id: 'up13', name: 'Deogarh', city: 'Lalitpur', image: 'https://placehold.co/600x400/ddd/fff?text=Deogarh', latitude: 24.5333, longitude: 78.2333 },
                { id: 'up14', name: 'Bithoor', city: 'Kanpur', image: 'https://placehold.co/600x400/eee/fff?text=Bithoor', latitude: 26.6167, longitude: 80.2667 },
                { id: 'up15', name: 'Nawabganj Bird Sanctuary', city: 'Unnao', image: 'https://placehold.co/600x400/fff/000?text=Nawabganj', latitude: 26.5667, longitude: 80.6333 }
            ]
        }
    },
    {
        state: "Uttarakhand",
        description: "The 'Land of the Gods', a Himalayan state known for its pilgrimage sites, yoga, and adventure.",
        image: "https://www.clubmahindra.com/blog/media/section_images/visit-in-u-b6fa5a61e8c38c7.jpg",
        places: {
            famous: [
                { id: 'uk01', name: 'Rishikesh', city: 'Rishikesh', image: 'https://images.unsplash.com/photo-1600929253389-9040a8a725e6?w=500&q=80', latitude: 30.0869, longitude: 78.2676 },
                { id: 'uk02', name: 'Haridwar', city: 'Haridwar', image: 'https://placehold.co/600x400/333/fff?text=Haridwar', latitude: 29.9457, longitude: 78.1642 },
                { id: 'uk03', name: 'Nainital', city: 'Nainital', image: 'https://placehold.co/600x400/444/fff?text=Nainital', latitude: 29.3919, longitude: 79.4542 },
                { id: 'uk04', name: 'Mussoorie', city: 'Dehradun', image: 'https://placehold.co/600x400/555/fff?text=Mussoorie', latitude: 30.4598, longitude: 78.0644 },
                { id: 'uk05', name: 'Jim Corbett National Park', city: 'Ramnagar', image: 'https://placehold.co/600x400/666/fff?text=Jim+Corbett', latitude: 29.5333, longitude: 78.7833 },
                { id: 'uk06', name: 'Auli', city: 'Chamoli', image: 'https://images.unsplash.com/photo-1611542555330-539798393758?w=500&q=80', latitude: 30.5333, longitude: 79.5667 },
                { id: 'uk07', name: 'Badrinath', city: 'Chamoli', image: 'https://placehold.co/600x400/888/fff?text=Badrinath', latitude: 30.7433, longitude: 79.4938 },
                { id: 'uk08', name: 'Kedarnath', city: 'Rudraprayag', image: 'https://placehold.co/600x400/999/fff?text=Kedarnath', latitude: 30.7346, longitude: 79.0669 }
            ],
            hidden: [
                { id: 'uk09', name: 'Chopta', city: 'Rudraprayag', image: 'https://placehold.co/600x400/aaa/fff?text=Chopta', latitude: 30.4833, longitude: 79.1667 },
                { id: 'uk10', name: 'Munsiyari', city: 'Pithoragarh', image: 'https://placehold.co/600x400/bbb/fff?text=Munsiyari', latitude: 30.0667, longitude: 80.2333 },
                { id: 'uk11', name: 'Kausani', city: 'Bageshwar', image: 'https://placehold.co/600x400/ccc/fff?text=Kausani', latitude: 29.8500, longitude: 79.6000 },
                { id: 'uk12', name: 'Lansdowne', city: 'Pauri Garhwal', image: 'https://placehold.co/600x400/ddd/fff?text=Lansdowne', latitude: 29.8333, longitude: 78.6833 },
                { id: 'uk13', name: 'Binsar Wildlife Sanctuary', city: 'Almora', image: 'https://placehold.co/600x400/eee/fff?text=Binsar', latitude: 29.7167, longitude: 79.7333 },
                { id: 'uk14', name: 'Harsil', city: 'Uttarkashi', image: 'https://placehold.co/600x400/fff/000?text=Harsil', latitude: 31.0333, longitude: 78.7333 },
                { id: 'uk15', name: 'Patal Bhuvaneshwar', city: 'Pithoragarh', image: 'https://placehold.co/600x400/111/fff?text=Patal', latitude: 29.7000, longitude: 80.1167 }
            ]
        }
    },
    {
        state: "West Bengal",
        description: "The cultural capital of India, known for its literature, colonial architecture, and the Sundarbans.",
        image: "https://www.holidify.com/images/bgImages/WEST-BENGAL.jpg",
        places: {
            famous: [
                { id: 'wb01', name: 'Kolkata', city: 'Kolkata', image: 'https://placehold.co/600x400/222/fff?text=Kolkata', latitude: 22.5726, longitude: 88.3639 },
                { id: 'wb02', name: 'Darjeeling', city: 'Darjeeling', image: 'https://placehold.co/600x400/333/fff?text=Darjeeling', latitude: 27.0410, longitude: 88.2663 },
                { id: 'wb03', name: 'Sundarbans National Park', city: 'Sundarbans', image: 'https://placehold.co/600x400/666/fff?text=Sundarbans', latitude: 21.9497, longitude: 88.8958 },
                { id: 'wb04', name: 'Howrah Bridge', city: 'Kolkata', image: 'https://images.unsplash.com/photo-1552661397-4233e1434c24?w=500&q=80', latitude: 22.5852, longitude: 88.3630 },
                { id: 'wb05', name: 'Victoria Memorial', city: 'Kolkata', image: 'https://placehold.co/600x400/333/fff?text=Victoria+Memorial', latitude: 22.5448, longitude: 88.3426 },
                { id: 'wb06', name: 'Shantiniketan', city: 'Bolpur', image: 'https://placehold.co/600x400/777/fff?text=Shantiniketan', latitude: 23.6833, longitude: 87.6833 },
                { id: 'wb07', name: 'Kalimpong', city: 'Kalimpong', image: 'https://placehold.co/600x400/888/fff?text=Kalimpong', latitude: 27.0667, longitude: 88.4667 },
                { id: 'wb08', name: 'Digha Beach', city: 'Digha', image: 'https://placehold.co/600x400/aaa/fff?text=Digha+Beach', latitude: 21.6250, longitude: 87.5167 }
            ],
            hidden: [
                { id: 'wb09', name: 'Jaldapara National Park', city: 'Alipurduar', image: 'https://placehold.co/600x400/bbb/fff?text=Jaldapara', latitude: 26.6833, longitude: 89.2833 },
                { id: 'wb10', name: 'Murshidabad', city: 'Murshidabad', image: 'https://placehold.co/600x400/ccc/fff?text=Murshidabad', latitude: 24.1833, longitude: 88.2667 },
                { id: 'wb11', name: 'Kurseong', city: 'Darjeeling', image: 'https://placehold.co/600x400/ddd/fff?text=Kurseong', latitude: 26.8833, longitude: 88.2833 },
                { id: 'wb12', name: 'Cooch Behar Palace', city: 'Cooch Behar', image: 'https://placehold.co/600x400/eee/fff?text=Cooch+Behar', latitude: 26.3167, longitude: 89.4500 },
                { id: 'wb13', name: 'Taki', city: 'North 24 Parganas', image: 'https://placehold.co/600x400/fff/000?text=Taki', latitude: 22.5833, longitude: 88.9167 },
                { id: 'wb14', name: 'Garh Panchkot', city: 'Purulia', image: 'https://placehold.co/600x400/111/fff?text=Garh+Panchkot', latitude: 23.6167, longitude: 86.7833 },
                { id: 'wb15', name: 'Bakkhali', city: 'South 24 Parganas', image: 'https://placehold.co/600x400/222/fff?text=Bakkhali', latitude: 21.5667, longitude: 88.2667 }
            ]
        }
    }
];

// --- UNION TERRITORIES DATA (All 8 UTs with Coordinates) ---
const unionTerritoriesData = [
    {
        state: "Andaman & Nicobar",
        description: "An archipelago of tropical islands known for pristine beaches, coral reefs, and lush rainforests.",
        image: "https://1.bp.blogspot.com/-E0rD8Dgg6Zw/W3GFIYj1-qI/AAAAAAAAAHc/CYwU0inTt_k7Pb1TngiuSj7NxTcANJxjQCLcBGAs/s1600/Andaman%2BLarge01449641394.JPG",
        places: {
            famous: [
                { id: 'an01', name: 'Cellular Jail', city: 'Port Blair', image: 'https://placehold.co/600x400/222/fff?text=Cellular+Jail', latitude: 11.6732, longitude: 92.7533 },
                { id: 'an02', name: 'Radhanagar Beach', city: 'Havelock Island', image: 'https://placehold.co/600x400/333/fff?text=Radhanagar', latitude: 12.0000, longitude: 92.9500 },
                { id: 'an03', name: 'Ross Island', city: 'Port Blair', image: 'https://placehold.co/600x400/444/fff?text=Ross+Island', latitude: 11.6833, longitude: 92.7667 },
                { id: 'an04', name: 'Neil Island', city: 'Neil Island', image: 'https://placehold.co/600x400/555/fff?text=Neil+Island', latitude: 11.8333, longitude: 93.0500 }
            ],
            hidden: [
                { id: 'an09', name: 'Limestone Caves', city: 'Baratang', image: 'https://placehold.co/600x400/aaa/fff?text=Limestone+Caves', latitude: 12.1667, longitude: 92.8000 },
                { id: 'an10', name: 'Guitar Island Beach', city: 'Long Island', image: 'https://placehold.co/600x400/bbb/fff?text=Guitar+Island', latitude: 12.4000, longitude: 92.9333 },
                { id: 'an11', name: 'Mount Harriet National Park', city: 'Port Blair', image: 'https://placehold.co/600x400/ccc/fff?text=Mount+Harriet', latitude: 11.7667, longitude: 92.7500 },
                { id: 'an12', name: 'Wandoor Beach', city: 'Port Blair', image: 'https://placehold.co/600x400/ddd/fff?text=Wandoor+Beach', latitude: 11.6000, longitude: 92.6167 }
            ]
        }
    },
    {
        state: "Chandigarh",
        description: "India's first planned city, known for its modern architecture and urban design by Le Corbusier.",
        image: "https://chaloghumane.com/wp-content/uploads/2021/08/chandigarh-rock-garden-1024x768.jpg",
        places: {
            famous: [
                { id: 'ch01', name: 'Rock Garden', city: 'Chandigarh', image: 'https://placehold.co/600x400/333/fff?text=Rock+Garden', latitude: 30.7528, longitude: 76.8100 },
                { id: 'ch02', name: 'Sukhna Lake', city: 'Chandigarh', image: 'https://placehold.co/600x400/444/fff?text=Sukhna+Lake', latitude: 30.7424, longitude: 76.8188 },
                { id: 'ch03', name: 'Rose Garden', city: 'Chandigarh', image: 'https://placehold.co/600x400/555/fff?text=Rose+Garden', latitude: 30.7486, longitude: 76.7828 },
                { id: 'ch04', name: 'Capitol Complex', city: 'Chandigarh', image: 'https://placehold.co/600x400/666/fff?text=Capitol+Complex', latitude: 30.7570, longitude: 76.8045 }
            ],
            hidden: [
                { id: 'ch05', name: 'Leisure Valley', city: 'Chandigarh', image: 'https://placehold.co/600x400/777/fff?text=Leisure+Valley', latitude: 30.7333, longitude: 76.7833 },
                { id: 'ch06', name: 'Government Museum and Art Gallery', city: 'Chandigarh', image: 'https://placehold.co/600x400/888/fff?text=Museum', latitude: 30.7481, longitude: 76.7877 },
                { id: 'ch07', name: 'Japanese Garden', city: 'Chandigarh', image: 'https://placehold.co/600x400/999/fff?text=Japanese+Garden', latitude: 30.7042, longitude: 76.7905 },
                { id: 'ch08', name: 'Terraced Garden', city: 'Chandigarh', image: 'https://placehold.co/600x400/aaa/fff?text=Terraced+Garden', latitude: 30.7186, longitude: 76.7725 }
            ]
        }
    },
    {
        state: "Dadra & Nagar Haveli and Daman & Diu",
        description: "A blend of Portuguese heritage, serene beaches, and lush greenery on the western coast.",
        image: "https://images.hindustantimes.com/rf/image_size_960x540/HT/p2/2020/02/13/Pictures/_950c16ba-4e35-11ea-93ec-7436143f72aa.png",
        places: {
            famous: [
                { id: 'dd01', name: 'Diu Fort', city: 'Diu', image: 'https://placehold.co/600x400/444/fff?text=Diu+Fort', latitude: 20.7145, longitude: 70.9944 },
                { id: 'dd02', name: 'Nagoa Beach', city: 'Diu', image: 'https://placehold.co/600x400/555/fff?text=Nagoa+Beach', latitude: 20.7000, longitude: 70.9167 },
                { id: 'dd03', name: 'Jampore Beach', city: 'Daman', image: 'https://placehold.co/600x400/666/fff?text=Jampore+Beach', latitude: 20.3667, longitude: 72.8167 },
                { id: 'dd04', name: 'Vanganga Garden', city: 'Silvassa', image: 'https://placehold.co/600x400/777/fff?text=Vanganga+Garden', latitude: 20.2667, longitude: 73.0167 }
            ],
            hidden: [
                { id: 'dd05', name: 'Gangeshwar Mahadev Temple', city: 'Diu', image: 'https://placehold.co/600x400/888/fff?text=Gangeshwar', latitude: 20.7000, longitude: 70.9500 },
                { id: 'dd06', name: 'INS Khukri Memorial', city: 'Diu', image: 'https://placehold.co/600x400/999/fff?text=INS+Khukri', latitude: 20.7167, longitude: 70.9833 },
                { id: 'dd07', name: 'Dudhni Lake', city: 'Silvassa', image: 'https://placehold.co/600x400/aaa/fff?text=Dudhni+Lake', latitude: 20.2833, longitude: 72.9000 },
                { id: 'dd08', name: 'Moti Daman Fort', city: 'Daman', image: 'https://placehold.co/600x400/bbb/fff?text=Moti+Daman', latitude: 20.4167, longitude: 72.8333 }
            ]
        }
    },
    {
        state: "Delhi",
        description: "The heart of India, a bustling metropolis that combines historical landmarks with modern life.",
        image: "https://www.tripsavvy.com/thmb/j612aq-Vz0HVu-KvH_OtNwrmE8A=/2122x1413/filters:fill(auto,1)/GettyImages-531732818-592d24ec3df78cbe7e956e68.jpg",
        places: {
            famous: [
                { id: 'dl01', name: 'India Gate', city: 'New Delhi', image: 'https://placehold.co/600x400/555/fff?text=India+Gate', latitude: 28.6129, longitude: 77.2295 },
                { id: 'dl02', name: 'Qutub Minar', city: 'New Delhi', image: 'https://placehold.co/600x400/666/fff?text=Qutub+Minar', latitude: 28.5245, longitude: 77.1855 },
                { id: 'dl03', name: 'Humayun\'s Tomb', city: 'New Delhi', image: 'https://placehold.co/600x400/777/fff?text=Humayun+Tomb', latitude: 28.5933, longitude: 77.2507 },
                { id: 'dl04', name: 'Red Fort', city: 'Delhi', image: 'https://placehold.co/600x400/888/fff?text=Red+Fort', latitude: 28.6562, longitude: 77.2410 }
            ],
            hidden: [
                { id: 'dl05', name: 'Agrasen ki Baoli', city: 'New Delhi', image: 'https://placehold.co/600x400/999/fff?text=Agrasen+Baoli', latitude: 28.6258, longitude: 77.2249 },
                { id: 'dl06', name: 'Hauz Khas Village', city: 'New Delhi', image: 'https://placehold.co/600x400/aaa/fff?text=Hauz+Khas', latitude: 28.5503, longitude: 77.1959 },
                { id: 'dl07', name: 'Mehrauli Archaeological Park', city: 'New Delhi', image: 'https://placehold.co/600x400/bbb/fff?text=Mehrauli+Park', latitude: 28.5204, longitude: 77.1824 },
                { id: 'dl08', name: 'Sunder Nursery', city: 'New Delhi', image: 'https://placehold.co/600x400/ccc/fff?text=Sunder+Nursery', latitude: 28.5925, longitude: 77.2458 }
            ]
        }
    },
    {
        state: "Jammu & Kashmir",
        description: "Often called 'Paradise on Earth', known for its stunning Himalayan landscapes, serene lakes, and lush valleys.",
        image: "https://kashmiriat.com/wp-content/uploads/2020/07/Bungus-Valley-traveling-time-1.jpg",
        places: {
            famous: [
                { id: 'jk01', name: 'Srinagar', city: 'Srinagar', image: 'https://placehold.co/600x400/666/fff?text=Srinagar', latitude: 34.0837, longitude: 74.7973 },
                { id: 'jk02', name: 'Gulmarg', city: 'Baramulla', image: 'https://placehold.co/600x400/777/fff?text=Gulmarg', latitude: 34.0488, longitude: 74.3806 },
                { id: 'jk03', name: 'Pahalgam', city: 'Anantnag', image: 'https://placehold.co/600x400/888/fff?text=Pahalgam', latitude: 34.0333, longitude: 75.3167 },
                { id: 'jk04', name: 'Vaishno Devi Temple', city: 'Katra', image: 'https://placehold.co/600x400/999/fff?text=Vaishno+Devi', latitude: 33.0298, longitude: 74.9483 }
            ],
            hidden: [
                { id: 'jk05', name: 'Aru Valley', city: 'Anantnag', image: 'https://placehold.co/600x400/aaa/fff?text=Aru+Valley', latitude: 34.0833, longitude: 75.2667 },
                { id: 'jk06', name: 'Betaab Valley', city: 'Anantnag', image: 'https://placehold.co/600x400/bbb/fff?text=Betaab+Valley', latitude: 34.0500, longitude: 75.3500 },
                { id: 'jk07', name: 'Doodhpathri', city: 'Budgam', image: 'https://placehold.co/600x400/ccc/fff?text=Doodhpathri', latitude: 33.8667, longitude: 74.5667 },
                { id: 'jk08', name: 'Sinthan Top', city: 'Anantnag', image: 'https://placehold.co/600x400/ddd/fff?text=Sinthan+Top', latitude: 33.6000, longitude: 75.5667 }
            ]
        }
    },
    {
        state: "Ladakh",
        description: "A high-altitude desert region known for its dramatic landscapes, Buddhist monasteries, and adventure sports.",
        image: "http://www.indiantourister.com/wp-content/uploads/2018/08/Leh.jpg",
        places: {
            famous: [
                { id: 'la01', name: 'Pangong Tso Lake', city: 'Leh', image: 'https://placehold.co/600x400/777/fff?text=Pangong+Tso', latitude: 33.7545, longitude: 78.6667 },
                { id: 'la02', name: 'Nubra Valley', city: 'Leh', image: 'https://placehold.co/600x400/888/fff?text=Nubra+Valley', latitude: 34.6922, longitude: 77.5647 },
                { id: 'la03', name: 'Khardung La Pass', city: 'Leh', image: 'https://placehold.co/600x400/999/fff?text=Khardung+La', latitude: 34.2786, longitude: 77.6045 },
                { id: 'la04', name: 'Thiksey Monastery', city: 'Leh', image: 'https://placehold.co/600x400/aaa/fff?text=Thiksey', latitude: 34.0569, longitude: 77.6692 }
            ],
            hidden: [
                { id: 'la05', name: 'Turtuk Village', city: 'Leh', image: 'https://placehold.co/600x400/bbb/fff?text=Turtuk', latitude: 34.9667, longitude: 76.8167 },
                { id: 'la06', name: 'Zanskar Valley', city: 'Kargil', image: 'https://placehold.co/600x400/ccc/fff?text=Zanskar', latitude: 33.7833, longitude: 76.8500 },
                { id: 'la07', name: 'Hunder Sand Dunes', city: 'Nubra', image: 'https://placehold.co/600x400/ddd/fff?text=Hunder', latitude: 34.5833, longitude: 77.5333 },
                { id: 'la08', name: 'Lamayuru Monastery', city: 'Kargil', image: 'https://placehold.co/600x400/eee/fff?text=Lamayuru', latitude: 34.2833, longitude: 76.7833 }
            ]
        }
    },
    {
        state: "Lakshadweep",
        description: "A tropical archipelago of 36 islands with coral reefs, sandy beaches, and turquoise lagoons.",
        image: "https://i.pinimg.com/originals/72/60/18/726018a48d25e8e59d0c8089858df926.jpg",
        places: {
            famous: [
                { id: 'ld01', name: 'Agatti Island', city: 'Agatti', image: 'https://placehold.co/600x400/888/fff?text=Agatti', latitude: 10.8500, longitude: 72.1833 },
                { id: 'ld02', name: 'Bangaram Atoll', city: 'Bangaram', image: 'https://placehold.co/600x400/999/fff?text=Bangaram', latitude: 10.9333, longitude: 72.2833 },
                { id: 'ld03', name: 'Kavaratti', city: 'Kavaratti', image: 'https://placehold.co/600x400/aaa/fff?text=Kavaratti', latitude: 10.5667, longitude: 72.6333 },
                { id: 'ld04', name: 'Minicoy Island', city: 'Minicoy', image: 'https://placehold.co/600x400/bbb/fff?text=Minicoy', latitude: 8.2833, longitude: 73.0333 }
            ],
            hidden: [
                { id: 'ld05', name: 'Kadmat Island', city: 'Kadmat', image: 'https://placehold.co/600x400/ccc/fff?text=Kadmat', latitude: 11.2167, longitude: 72.7833 },
                { id: 'ld06', name: 'Kalpeni Island', city: 'Kalpeni', image: 'https://placehold.co/600x400/ddd/fff?text=Kalpeni', latitude: 10.0667, longitude: 73.6333 },
                { id: 'ld07', name: 'Thinnakara Island', city: 'Thinnakara', image: 'https://placehold.co/600x400/eee/fff?text=Thinnakara', latitude: 10.9500, longitude: 72.2667 },
                { id: 'ld08', name: 'Pitti Bird Sanctuary', city: 'Pitti', image: 'https://placehold.co/600x400/fff/000?text=Pitti', latitude: 10.8167, longitude: 72.6333 }
            ]
        }
    },
    {
        state: "Puducherry",
        description: "The 'French Riviera of the East', known for its French colonial architecture, serene ashrams, and beaches.",
        image: "https://pondicherrytourism.co.in/images/places-to-visit/header/basilica-of-the-sacred-heart-of-jesus-puducherry-tourism-entry-fee-timings-holidays-reviews-header.jpg",
        places: {
            famous: [
                { id: 'py01', name: 'Promenade Beach', city: 'Puducherry', image: 'https://placehold.co/600x400/999/fff?text=Promenade', latitude: 11.9333, longitude: 79.8333 },
                { id: 'py02', name: 'Auroville', city: 'Viluppuram', image: 'https://placehold.co/600x400/aaa/fff?text=Auroville', latitude: 12.0074, longitude: 79.8092 },
                { id: 'py03', name: 'French Quarter', city: 'Puducherry', image: 'https://placehold.co/600x400/bbb/fff?text=French+Quarter', latitude: 11.9320, longitude: 79.8330 },
                { id: 'py04', name: 'Aurobindo Ashram', city: 'Puducherry', image: 'https://placehold.co/600x400/ccc/fff?text=Aurobindo', latitude: 11.9358, longitude: 79.8338 }
            ],
            hidden: [
                { id: 'py05', name: 'Paradise Beach', city: 'Puducherry', image: 'https://placehold.co/600x400/ddd/fff?text=Paradise+Beach', latitude: 11.8667, longitude: 79.8000 },
                { id: 'py06', name: 'Serenity Beach', city: 'Puducherry', image: 'https://placehold.co/600x400/eee/fff?text=Serenity+Beach', latitude: 11.9667, longitude: 79.8333 },
                { id: 'py07', name: 'Ousteri Lake', city: 'Puducherry', image: 'https://placehold.co/600x400/fff/000?text=Ousteri+Lake', latitude: 11.9500, longitude: 79.7500 },
                { id: 'py08', name: 'Karaikal Beach', city: 'Karaikal', image: 'https://placehold.co/600x400/111/fff?text=Karaikal', latitude: 10.9167, longitude: 79.8333 }
            ]
        }
    }
];

const allSpots = getAllSpots(statesData, unionTerritoriesData);

// --- API ROUTES ---

app.get('/api/places', (req, res) => {
    console.log('Request received for /api/places');
    res.json({
        states: statesData,
        unionTerritories: unionTerritoriesData
    });
});

app.post('/api/suggest', (req, res) => {
    const { query } = req.body;

    if (!query) {
        return res.status(400).json({ error: 'Query is required.' });
    }

    console.log(`Received suggestion query: "${query}"`);
    const suggestion = getSuggestion(query, allSpots);

    if (suggestion) {
        res.json({ suggestion });
    } else {
        res.json({ suggestion: null, message: "Sorry, I couldn't find a matching place. Please try describing it differently." });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
});