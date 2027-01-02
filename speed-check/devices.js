/* Device and gateway lists, copied as they are from Cable Academy lesson 4.7. [name, Wi-Fi generation, speed cap, note] */
var GW={XB3:[600,5],XB6:[1000,5],XB7:[2500,6],XB8:[2500,6.5],XB9:[2000,7],XB10:[10000,7]}, GEN={4:100,5:400,6:750,6.5:1100,7:1500};
      var PH=[['Apple iPhone','iPhone 18 Pro / 18 Pro Max',7],['Apple iPhone','iPhone Duo (foldable)',7],['Apple iPhone','iPhone 18',7],['Apple iPhone','iPhone 17 Pro / 17 Pro Max',7],['Apple iPhone','iPhone Air',7],['Apple iPhone','iPhone 17',7],['Apple iPhone','iPhone 17e',6],
        ['Apple iPhone','iPhone 16 Pro / 16 Pro Max',7],['Apple iPhone','iPhone 16 / 16 Plus',7],['Apple iPhone','iPhone 16e',6],['Apple iPhone','iPhone 15 Pro / 15 Pro Max',6.5],['Apple iPhone','iPhone 15 / 15 Plus',6],
        ['Apple iPhone','iPhone 14 (all models)',6],['Apple iPhone','iPhone 13 (all models)',6],['Apple iPhone','iPhone 12 (all models)',6],['Apple iPhone','iPhone 11 (all models)',6],['Apple iPhone','iPhone SE (2020 / 2022)',6],['Apple iPhone','iPhone XR / XS',5],
        ['Samsung Galaxy','Galaxy S26 / S26+ / S26 Ultra',7],['Samsung Galaxy','Galaxy S26 FE',6.5],['Samsung Galaxy','Galaxy S25 / S25+ / S25 Ultra',7],['Samsung Galaxy','Galaxy S24 Ultra',7],['Samsung Galaxy','Galaxy S24 / S24+',6.5],['Samsung Galaxy','Galaxy S23 / S23+ / S23 Ultra',6.5],
        ['Samsung Galaxy','Galaxy S22 / S22+ / S22 Ultra',6.5],['Samsung Galaxy','Galaxy S21 / S21+',6],['Samsung Galaxy','Galaxy Z Fold7 / Z Flip7',7],['Samsung Galaxy','Galaxy Z Fold6',6.5],['Samsung Galaxy','Galaxy A56',6],['Samsung Galaxy','Galaxy A15 / A16 / A17',5],
        ['Google Pixel','Pixel 10 Pro / 10 Pro XL',7],['Google Pixel','Pixel 10',6.5],['Google Pixel','Pixel 10a / 9a',6.5],['Google Pixel','Pixel 11 Pro Fold',7],['Google Pixel','Pixel 10 Pro Fold',7],['Google Pixel','Pixel 9 Pro Fold',7],['Google Pixel','Pixel 11 Pro / 11 Pro XL',7],['Google Pixel','Pixel 11',6.5],['Google Pixel','Pixel 9 Pro / 9 Pro XL',7],['Google Pixel','Pixel 9',7]], /* saved picks go by position: add new phones at the end, then put them in menu order in PHO */ GK={4:'w4',5:'w5',6:'w6',6.5:'w6e',7:'w7'}, GN={4:'Wi-Fi 4',5:'Wi-Fi 5',6:'Wi-Fi 6',6.5:'Wi-Fi 6E',7:'Wi-Fi 7'};
      var PHO=PH.map(function(_,i){ return i; }).slice(0,30).concat([36,33,37,30,34,31,32,38,35,39]);
      var LP=[['Wi-Fi 4 laptop (N150 / N300)','Laptop Wi-Fi 4 (N150 / N300)',4,0,''],['Other Wi-Fi 5 laptop (AC600–AC1300)','Otra laptop Wi-Fi 5 (AC600–AC1300)',5,0,''],
        ['Budget USB dongle (Wi-Fi 5)','Adaptador USB económico (Wi-Fi 5)',5,0,''],['“Nano” USB adapter, 1x1 (Wi-Fi 5)','Adaptador USB “nano”, 1x1 (Wi-Fi 5)',5,0,'x1'],
        ['Intel AX200 / AX201, Killer AX1650','Intel AX200 / AX201, Killer AX1650',6,0,''],['Other Wi-Fi 6 laptop (AX1800–AX3000)','Otra laptop Wi-Fi 6 (AX1800–AX3000)',6,0,''],
        ['Wi-Fi 6 USB adapter in a USB 2.0 port','Adaptador USB Wi-Fi 6 en un puerto USB 2.0',6,0,'usb2'],
        ['Intel AX210 / AX211, Killer AX1675','Intel AX210 / AX211, Killer AX1675',6.5,1300,''],['Other Wi-Fi 6E laptop (AXE3000–AXE5400)','Otra laptop Wi-Fi 6E (AXE3000–AXE5400)',6.5,1300,''],
        ['Intel BE200 / BE201 / BE211, Killer BE1750','Intel BE200 / BE201 / BE211, Killer BE1750',7,2000,''],['Wi-Fi 7 USB 3.0 adapter','Adaptador USB 3.0 Wi-Fi 7',7,1800,''],
        /* Dec 22 (Dillon): common Windows cards, from the makers' spec sheets. Add new ones at the END: saved picks are stored by position. Menu order is LPG below.
           Speeds are about 60 to 65% of the link rate on the channel width it will really get: 80 MHz on 5 GHz, 160 MHz on 6 GHz. */
        ['Intel Wireless-AC 9260 / 9560','Intel Wireless-AC 9260 / 9560',5,550,'w160'],['Intel AC 7265 / 8260 / 8265','Intel AC 7265 / 8260 / 8265',5,550,''],
        ['Intel AC 3165 / 3168 / 9461 / 9462 (1x1)','Intel AC 3165 / 3168 / 9461 / 9462 (1x1)',5,500,'x1'],['Realtek RTL8821CE, Qualcomm QCA9377 (1x1)','Realtek RTL8821CE, Qualcomm QCA9377 (1x1)',5,500,'x1'],
        ['Realtek RTL8822CE, Qualcomm QCA6174A','Realtek RTL8822CE, Qualcomm QCA6174A',5,550,''],['Intel AX101 (1x1)','Intel AX101 (1x1)',6,0,'x1'],['Intel AX203','Intel AX203',6,0,''],
        ['Realtek RTL8852BE','Realtek RTL8852BE',6,0,''],['MediaTek MT7921, AMD RZ608','MediaTek MT7921, AMD RZ608',6.5,750,''],['MediaTek MT7922, AMD RZ616','MediaTek MT7922, AMD RZ616',6.5,1300,''],
        ['Realtek RTL8852CE','Realtek RTL8852CE',6.5,1300,''],['Qualcomm FastConnect 6900','Qualcomm FastConnect 6900',6.5,1300,''],
        ['Intel BE202 / BE213, MediaTek MT7925 (RZ717)','Intel BE202 / BE213, MediaTek MT7925 (RZ717)',7,1300,''],['Qualcomm FastConnect 7800 (Snapdragon laptops)','Qualcomm FastConnect 7800 (laptops Snapdragon)',7,2000,'']];
      var LPG=[['Wi-Fi 7',[9,23,24]],['Wi-Fi 6E',[7,19,20,21,22,8]],['Wi-Fi 6',[4,17,16,18,5]],['Wi-Fi 5',[11,12,13,14,15,1]],['Wi-Fi 4',[0]],['USB',[10,6,2,3]]];
      var MAC=[['MacBook Pro M6 (2026)',7,1300],['MacBook Air M5 (13" / 15", 2026)',7,1300],['MacBook Pro 14" / 16" M5 Pro / M5 Max (2026)',7,1300],['MacBook Neo (2026)',6.5,1300],['MacBook Pro 14" M5 (2025)',6.5,1300],
        ['MacBook Air M4 (13" / 15", 2025)',6.5,1300],['MacBook Pro M4 / M4 Pro / M4 Max (2024)',6.5,1300],['MacBook Air M3 (13" / 15", 2024)',6.5,1300],['MacBook Pro M3 / M3 Pro / M3 Max (2023)',6.5,1300],
        ['MacBook Pro M2 Pro / M2 Max (2023)',6.5,1300],['MacBook Air M2 (13" 2022 / 15" 2023)',6,0],['MacBook Pro 13" M2 (2022)',6,0],['MacBook Pro 14" / 16" M1 Pro / M1 Max (2021)',6,0],
        ['MacBook Air M1 (2020)',6,0],['MacBook Pro 13" M1 (2020)',6,0]];
