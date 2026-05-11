-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 08, 2026 at 04:43 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `velvra_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` varchar(50) NOT NULL,
  `userId` varchar(50) DEFAULT NULL,
  `userName` varchar(255) DEFAULT NULL,
  `userEmail` varchar(255) DEFAULT NULL,
  `items` text DEFAULT NULL,
  `address` text DEFAULT NULL,
  `payment` varchar(50) DEFAULT NULL,
  `subtotal` int(11) DEFAULT NULL,
  `shipping` int(11) DEFAULT NULL,
  `total` int(11) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `statusHistory` text DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `userId`, `userName`, `userEmail`, `items`, `address`, `payment`, `subtotal`, `shipping`, `total`, `status`, `statusHistory`, `createdAt`) VALUES
('VLV-364856', 'u69fd2df429d47', 'Johhn Doe', 'johndoe@gmail.com', '[{\"productId\":10,\"size\":\"One Size\",\"color\":0,\"qty\":1,\"cartId\":1778200054302,\"productName\":\"Beach Towel\",\"emoji\":\"Beach Towel.png\",\"price\":490}]', '{\"fn\":\"Johhn\",\"ln\":\"Doe\",\"phone\":\"12345678910\",\"street\":\"looc\",\"city\":\"looc\",\"province\":\"occidental mindoro\",\"zip\":\"1109\",\"country\":\"Philippines\",\"notes\":\"\"}', 'cod', 490, 150, 640, 'Delivered', '[{\"status\":\"Pending\",\"time\":\"2026-05-08T00:28:02.250Z\",\"note\":\"Order placed by customer\"},{\"status\":\"Confirmed\",\"time\":\"2026-05-08T00:29:04.321Z\",\"note\":\"Updated by staff\"},{\"status\":\"Processing\",\"time\":\"2026-05-08T00:29:05.725Z\",\"note\":\"Updated by staff\"},{\"status\":\"Packed\",\"time\":\"2026-05-08T00:29:06.900Z\",\"note\":\"Updated by staff\"},{\"status\":\"Shipped\",\"time\":\"2026-05-08T00:29:07.937Z\",\"note\":\"Updated by staff\"},{\"status\":\"Out for Delivery\",\"time\":\"2026-05-08T00:29:08.813Z\",\"note\":\"Updated by staff\"},{\"status\":\"Delivered\",\"time\":\"2026-05-08T00:29:09.798Z\",\"note\":\"Updated by staff\"}]', '2026-05-08 00:28:02');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `price` int(11) DEFAULT NULL,
  `salePrice` int(11) DEFAULT NULL,
  `emoji` varchar(50) DEFAULT NULL,
  `colors` text DEFAULT NULL,
  `sizes` text DEFAULT NULL,
  `stock` text DEFAULT NULL,
  `isNew` tinyint(1) DEFAULT NULL,
  `isSale` tinyint(1) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `sold` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `category`, `price`, `salePrice`, `emoji`, `colors`, `sizes`, `stock`, `isNew`, `isSale`, `description`, `sold`) VALUES
(1, 'Swim Trunks', 'Men', 690, NULL, 'Men Swim Trunks.png', '[\"#1a6b8a\"]', '[\"S\",\"M\",\"L\",\"XL\"]', '{\"S\":20,\"M\":25,\"L\":18,\"XL\":10}', 1, 0, 'Quick-dry swim trunks with elastic waistband and mesh lining. Perfect for beach days and pool parties.', 185),
(2, 'Rash Guard Shirt', 'Men', 890, NULL, 'Men Rash Guard.png', '[\"#2d4a6b\"]', '[\"S\",\"M\",\"L\",\"XL\"]', '{\"S\":15,\"M\":20,\"L\":18,\"XL\":8}', 1, 0, 'UV-protective rash guard shirt with UPF 50+. Lightweight and fast-drying for surfing and water sports.', 142),
(3, 'Sleeveless Beach Tank Top', 'Men', 490, 390, 'Sleeveless Beach Tank Tops.png', '[\"#c4b49a\"]', '[\"S\",\"M\",\"L\",\"XL\"]', '{\"S\":22,\"M\":30,\"L\":25,\"XL\":12}', 0, 1, 'Breathable cotton-blend sleeveless tank top. Relaxed fit ideal for beach lounging and casual wear.', 210),
(4, 'Hawaiian Polo Shirt', 'Men', 790, NULL, 'Hawaiian Polo Shirts.png', '[\"#2a7a5a\"]', '[\"S\",\"M\",\"L\",\"XL\"]', '{\"S\":14,\"M\":18,\"L\":15,\"XL\":9}', 1, 0, 'Classic Hawaiian print polo shirt with tropical floral patterns. Button-up collar with relaxed island style.', 98),
(5, 'Quick-Dry Beach Shorts', 'Men', 590, 490, 'Men Quick-Dry Beach Shorts.png', '[\"#3a5a7a\"]', '[\"S\",\"M\",\"L\",\"XL\"]', '{\"S\":18,\"M\":22,\"L\":20,\"XL\":10}', 0, 1, 'Lightweight quick-dry beach shorts with side pockets and drawstring waist.', 167),
(6, 'Beach Sandals', 'Men', 490, NULL, 'Men Flip-flops.png', '[\"#4a3020\"]', '[\"S\",\"M\",\"L\",\"XL\"]', '{\"S\":20,\"M\":25,\"L\":22,\"XL\":12}', 0, 0, 'Comfortable beach sandals with contoured footbed and non-slip sole.', 230),
(7, 'Swim Briefs', 'Men', 390, NULL, 'Men Swim Briefs.png', '[\"#1a3a5a\"]', '[\"S\",\"M\",\"L\",\"XL\"]', '{\"S\":15,\"M\":20,\"L\":18,\"XL\":8}', 0, 0, 'Athletic-fit swim briefs with chlorine-resistant fabric.', 75),
(9, 'Sunglasses', 'Accessories', 890, NULL, 'Sunglass.png', '[\"#2d2d2d\"]', '[\"One Size\"]', '{\"One Size\":25}', 1, 0, 'Polarized sunglasses with UV400 protection.', 156),
(10, 'Beach Towel', 'Accessories', 490, NULL, 'Beach Towel.png', '[\"#1a6b8a\"]', '[\"One Size\"]', '{\"One Size\":29}', 0, 0, 'Oversized microfiber beach towel. Quick-dry and sand-resistant.', 199),
(11, 'Beach Tote Bag', 'Accessories\r\n', 690, NULL, 'Beach Tote Bag.jpg', '[\"#3a5a4a\"]', '[\"One Size\"]', '{\"One Size\":18}', 0, 0, 'Water-resistant canvas beach tote bag with interior pockets.', 88),
(12, 'Bikini Set', 'Women', 890, 690, 'Women Bikini Sets.png', '[\"#d4a0a0\"]', '[\"XS\",\"S\",\"M\",\"L\"]', '{\"XS\":12,\"S\":18,\"M\":15,\"L\":8}', 1, 1, 'Stylish two-piece bikini set with adjustable straps and removable padding.', 245),
(13, 'One-Piece Swimsuit', 'Women', 990, NULL, 'Women One-Piece Swimsuit.png', '[\"#1a4a6a\"]', '[\"XS\",\"S\",\"M\",\"L\"]', '{\"XS\":10,\"S\":15,\"M\":12,\"L\":7}', 1, 0, 'Elegant one-piece swimsuit with tummy control panel.', 178),
(14, 'Beach Cover-Up', 'Women', 690, NULL, 'Women Beach Cover-ups.png', '[\"#c4b49a\"]', '[\"S\",\"M\",\"L\"]', '{\"S\":14,\"M\":18,\"L\":10}', 0, 0, 'Lightweight sheer beach cover-up with crochet detailing.', 132),
(15, 'Cropped Rash Guard', 'Women', 790, 590, 'Women Cropped Rash Guards.png', '[\"#5a8a9a\"]', '[\"XS\",\"S\",\"M\",\"L\"]', '{\"XS\":8,\"S\":12,\"M\":10,\"L\":6}', 1, 1, 'Cropped rash guard with UPF 50+ protection.', 95),
(16, 'Beach Dress', 'Women', 890, NULL, 'Women Beach Dresses.png', '[\"#e8c4a0\"]', '[\"XS\",\"S\",\"M\",\"L\"]', '{\"XS\":10,\"S\":14,\"M\":12,\"L\":8}', 1, 0, 'Flowy beach dress with tropical print.', 167),
(17, 'Straw Hat', 'Women', 490, NULL, 'Women Straw Hats.png', '[\"#c4a060\"]', '[\"One Size\"]', '{\"One Size\":25}', 0, 0, 'Classic wide-brim straw hat with ribbon trim.', 189),
(18, 'Beach Sandals', 'Women', 490, 390, 'Women Beach Sandals.png', '[\"#d4a0a0\"]', '[\"S\",\"M\",\"L\"]', '{\"S\":18,\"M\":22,\"L\":15}', 0, 1, 'Elegant beach sandals with cushioned sole.', 210),
(20, 'Sarong / Wrap Skirt', 'Women', 490, NULL, 'Women Sarongs.png', '[\"#d4a0a0\"]', '[\"One Size\"]', '{\"One Size\":22}', 1, 0, 'Versatile sarong wrap skirt with tropical batik print.', 156),
(22, 'Kids Swim Shorts', 'Kids', 390, NULL, 'Kids Swim Shorts.png', '[\"#4a8ab0\"]', '[\"3-4Y\",\"5-6Y\",\"7-8Y\",\"9-10Y\"]', '{\"3-4Y\":15,\"5-6Y\":20,\"7-8Y\":18,\"9-10Y\":12}', 1, 0, 'Colorful kids swim shorts with elastic waistband.', 165),
(23, 'Kids Rash Guard', 'Kids', 490, 390, 'Kids Rash Guards.png', '[\"#3a7a9a\"]', '[\"3-4Y\",\"5-6Y\",\"7-8Y\",\"9-10Y\"]', '{\"3-4Y\":12,\"5-6Y\":18,\"7-8Y\":15,\"9-10Y\":10}', 1, 1, 'UPF 50+ kids rash guard with fun prints.', 132),
(24, 'Kids Swim Cap', 'Kids', 190, NULL, 'Kids Swim Caps.png', '[\"#5ab0d0\"]', '[\"S\",\"M\",\"L\"]', '{\"S\":25,\"M\":30,\"L\":20}', 0, 0, 'Silicone swim cap for kids with colorful designs.', 98),
(25, 'Inflatable Floater', 'Kids', 590, 490, 'Inflatable Floaters.png', '[\"#f0a040\"]', '[\"One Size\"]', '{\"One Size\":20}', 1, 1, 'Fun animal-shaped inflatable floater for kids.', 210),
(26, 'Kids Beach Hat', 'Kids', 290, NULL, 'Kids Beach Hats.png', '[\"#c4b49a\"]', '[\"S\",\"M\",\"L\"]', '{\"S\":20,\"M\":25,\"L\":15}', 0, 0, 'Cute bucket-style beach hat for kids with UPF 50+ protection.', 145),
(27, 'Kids Sandals', 'Kids', 390, NULL, 'Kids Sandals.png', '[\"#4a8a6a\"]', '[\"3-4Y\",\"5-6Y\",\"7-8Y\",\"9-10Y\"]', '{\"3-4Y\":15,\"5-6Y\":20,\"7-8Y\":18,\"9-10Y\":10}', 0, 0, 'Durable kids beach sandals with non-slip sole.', 178),
(32, 'Foldable Beach Chair', 'Accessories', 1290, 990, 'Foldable Chair.png', '[\"#4a6a8a\"]', '[\"One Size\"]', '{\"One Size\":12}', 1, 1, 'Lightweight foldable beach chair with carrying bag.', 78),
(33, 'Beach Ball', 'Accessories', 190, NULL, 'Beach Ball.png', '[\"#f0a040\"]', '[\"One Size\"]', '{\"One Size\":40}', 0, 0, 'Classic inflatable beach ball for fun in the sun.', 310),
(34, 'Beach Racket Set', 'Accessories', 590, NULL, 'Beach Racket Set.png', '[\"#6a8a4a\"]', '[\"One Size\"]', '{\"One Size\":15}', 0, 0, 'Premium beach racket set with 2 paddles and 2 balls.', 95),
(35, 'Beach Picnic Set', 'Accessories', 1490, NULL, 'Beach Picnic Set.png', '[\"#c4a060\"]', '[\"One Size\"]', '{\"One Size\":8}', 1, 0, 'Complete beach picnic set with blanket, plates, cups, and utensils for 4.', 45);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(50) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `role` varchar(50) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `createdAt` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `name`, `phone`, `role`, `address`, `createdAt`) VALUES
('admin', 'admin@sulyap.com', 'admin123', 'Admin User', '09001234567', 'admin', NULL, '2026-05-08 08:14:13'),
('u69fd2df429d47', 'johndoe@gmail.com', '123456', 'Johhn Doe', '12345678910', 'customer', NULL, '2026-05-08 02:27:32');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
