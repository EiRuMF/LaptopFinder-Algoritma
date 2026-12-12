/**
 * Data contoh (fallback) bila file data/laptop_price.csv belum ditaruh.
 * Format: Company|Product|TypeName|Inches|ScreenResolution|Cpu|Ram|Memory|Gpu|OpSys|Weight|Price_euros
 * Untuk data asli, download dari Kaggle dan taruh di backend/data/laptop_price.csv
 */
export const SAMPLE_ROWS: string[] = [
  'Apple|MacBook Pro|Ultrabook|13.3|IPS Panel Retina Display 2560x1600|Intel Core i5 2.3GHz|8GB|128GB SSD|Intel Iris Plus Graphics 640|macOS|1.37kg|1339.69',
  'Apple|Macbook Air|Ultrabook|13.3|1440x900|Intel Core i5 1.8GHz|8GB|128GB Flash Storage|Intel HD Graphics 6000|macOS|1.34kg|898.94',
  'HP|250 G6|Notebook|15.6|Full HD 1920x1080|Intel Core i5 7200U 2.5GHz|8GB|256GB SSD|Intel HD Graphics 620|No OS|1.86kg|575',
  'Apple|MacBook Pro|Ultrabook|15.4|IPS Panel Retina Display 2880x1800|Intel Core i7 2.7GHz|16GB|512GB SSD|AMD Radeon Pro 455|macOS|1.83kg|2537.45',
  'Acer|Aspire 3|Notebook|15.6|1366x768|AMD A9-Series 9420 3GHz|4GB|500GB HDD|AMD Radeon R5|Windows 10|2.1kg|400',
  'Asus|ZenBook UX430UA|Ultrabook|14|Full HD 1920x1080|Intel Core i7 8550U 1.8GHz|8GB|256GB SSD|Intel UHD Graphics 620|Windows 10|1.25kg|899',
  'Dell|Inspiron 3567|Notebook|15.6|Full HD 1920x1080|Intel Core i3 7100U 2.4GHz|4GB|1TB HDD|Intel HD Graphics 620|Windows 10|2.2kg|400',
  'Lenovo|IdeaPad 320-15ISK|Notebook|15.6|1366x768|Intel Core i3 6006U 2GHz|4GB|500GB HDD|Intel HD Graphics 520|No OS|2.2kg|289',
  'MSI|GE72VR 6RF Apache Pro|Gaming|17.3|Full HD 1920x1080|Intel Core i7 6700HQ 2.6GHz|16GB|256GB SSD + 1TB HDD|Nvidia GeForce GTX 1060|Windows 10|2.7kg|1899',
  'Lenovo|ThinkPad E470|Notebook|14|Full HD 1920x1080|Intel Core i5 7200U 2.5GHz|8GB|256GB SSD|Intel HD Graphics 620|Windows 10|1.75kg|799',
  'Lenovo|ThinkPad X1 Carbon|Ultrabook|14|IPS Panel Full HD 1920x1080|Intel Core i7 7500U 2.7GHz|16GB|512GB SSD|Intel HD Graphics 620|Windows 10|1.13kg|2099',
  'Lenovo|ThinkPad L470|Notebook|14|Full HD 1920x1080|Intel Core i5 7200U 2.5GHz|8GB|256GB SSD|Intel HD Graphics 620|Windows 10|1.7kg|949',
  'HP|ProBook 450 G4|Notebook|15.6|Full HD 1920x1080|Intel Core i5 7200U 2.5GHz|8GB|500GB HDD|Nvidia GeForce 930MX|Windows 10|2.04kg|749',
  'HP|Spectre x360|2 in 1 Convertible|13.3|IPS Panel Full HD / Touchscreen 1920x1080|Intel Core i7 8550U 1.8GHz|16GB|512GB SSD|Intel UHD Graphics 620|Windows 10|1.29kg|1799',
  'Dell|XPS 13|Ultrabook|13.3|IPS Panel Quad HD+ / Touchscreen 3200x1800|Intel Core i7 8550U 1.8GHz|16GB|512GB SSD|Intel UHD Graphics 620|Windows 10|1.2kg|1949',
  'Dell|Latitude 5480|Notebook|14|Full HD 1920x1080|Intel Core i5 7300U 2.6GHz|8GB|256GB SSD|Intel HD Graphics 620|Windows 10|1.64kg|1099',
  'Dell|Alienware 17|Gaming|17.3|IPS Panel Full HD 1920x1080|Intel Core i7 7700HQ 2.8GHz|16GB|256GB SSD + 1TB HDD|Nvidia GeForce GTX 1070|Windows 10|4.42kg|2499',
  'Asus|VivoBook X540YA-XX519T|Notebook|15.6|1366x768|AMD E-Series E2-6110 1.5GHz|4GB|500GB HDD|AMD Radeon R2|Windows 10|2kg|229',
  'Asus|ROG Strix GL702VM|Gaming|17.3|Full HD 1920x1080|Intel Core i7 6700HQ 2.6GHz|16GB|256GB SSD + 1TB HDD|Nvidia GeForce GTX 1060|Windows 10|2.7kg|1799',
  'Asus|ZenBook Flip UX360CA|2 in 1 Convertible|13.3|Full HD / Touchscreen 1920x1080|Intel Core M 6Y30 0.9GHz|8GB|512GB SSD|Intel HD Graphics 515|Windows 10|1.3kg|1099',
  'Acer|Swift 3|Ultrabook|14|IPS Panel Full HD 1920x1080|Intel Core i5 7200U 2.5GHz|8GB|256GB SSD|Intel HD Graphics 620|Windows 10|1.5kg|649',
  'Acer|Predator Helios 300|Gaming|15.6|IPS Panel Full HD 1920x1080|Intel Core i7 7700HQ 2.8GHz|16GB|256GB SSD|Nvidia GeForce GTX 1050 Ti|Windows 10|2.7kg|1299',
  'Acer|Chromebook C738T-C2EJ|2 in 1 Convertible|11.6|IPS Panel 1366x768|Intel Celeron Dual Core N3060 1.6GHz|4GB|32GB Flash Storage|Intel HD Graphics 400|Chrome OS|1.3kg|349',
  'HP|EliteBook 840 G3|Ultrabook|14|Full HD 1920x1080|Intel Core i5 6200U 2.3GHz|8GB|256GB SSD|Intel HD Graphics 520|Windows 7|1.5kg|1049',
  'HP|Pavilion 15-AW|Notebook|15.6|Full HD 1920x1080|AMD A10-Series 9600P 2.4GHz|8GB|1TB HDD|AMD Radeon R7 M440|Windows 10|2.04kg|549',
  'Lenovo|Yoga 520-14IKB|2 in 1 Convertible|14|Full HD / Touchscreen 1920x1080|Intel Core i5 7200U 2.5GHz|8GB|256GB SSD|Intel HD Graphics 620|Windows 10|1.74kg|879',
  'Lenovo|Legion Y520-15IKBN|Gaming|15.6|IPS Panel Full HD 1920x1080|Intel Core i5 7300HQ 2.5GHz|8GB|1TB HDD|Nvidia GeForce GTX 1050|No OS|2.5kg|899',
  'Toshiba|Portege Z30-C-1CV|Notebook|13.3|1366x768|Intel Core i5 6200U 2.3GHz|8GB|256GB SSD|Intel HD Graphics 520|Windows 7|1.2kg|1199',
  'Microsoft|Surface Laptop|Ultrabook|13.5|Touchscreen 2256x1504|Intel Core i5 7200U 2.5GHz|8GB|256GB SSD|Intel HD Graphics 620|Windows 10 S|1.252kg|1299',
  'Samsung|Notebook 9 Pro|2 in 1 Convertible|13.3|Full HD / Touchscreen 1920x1080|Intel Core i7 7500U 2.7GHz|8GB|256GB SSD|Intel HD Graphics 620|Windows 10|1.26kg|1349',
  'Razer|Blade Pro|Gaming|17.3|IPS Panel 4K Ultra HD / Touchscreen 3840x2160|Intel Core i7 7820HK 2.9GHz|32GB|1TB SSD|Nvidia GeForce GTX 1080|Windows 10|3.49kg|4899',
];
