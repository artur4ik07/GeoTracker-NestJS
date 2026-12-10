/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 38.0, "minX": 0.0, "maxY": 794.0, "series": [{"data": [[0.0, 38.0], [0.1, 50.0], [0.2, 51.0], [0.3, 53.0], [0.4, 55.0], [0.5, 56.0], [0.6, 57.0], [0.7, 58.0], [0.8, 59.0], [0.9, 60.0], [1.0, 62.0], [1.1, 63.0], [1.2, 64.0], [1.3, 65.0], [1.4, 66.0], [1.5, 67.0], [1.6, 68.0], [1.7, 70.0], [1.8, 71.0], [1.9, 73.0], [2.0, 74.0], [2.1, 75.0], [2.2, 77.0], [2.3, 78.0], [2.4, 79.0], [2.5, 80.0], [2.6, 81.0], [2.7, 82.0], [2.8, 83.0], [2.9, 83.0], [3.0, 84.0], [3.1, 85.0], [3.2, 86.0], [3.3, 87.0], [3.4, 88.0], [3.5, 89.0], [3.6, 89.0], [3.7, 91.0], [3.8, 91.0], [3.9, 92.0], [4.0, 93.0], [4.1, 94.0], [4.2, 95.0], [4.3, 95.0], [4.4, 96.0], [4.5, 97.0], [4.6, 98.0], [4.7, 99.0], [4.8, 100.0], [4.9, 100.0], [5.0, 101.0], [5.1, 102.0], [5.2, 103.0], [5.3, 103.0], [5.4, 104.0], [5.5, 105.0], [5.6, 105.0], [5.7, 106.0], [5.8, 106.0], [5.9, 107.0], [6.0, 108.0], [6.1, 109.0], [6.2, 109.0], [6.3, 110.0], [6.4, 111.0], [6.5, 112.0], [6.6, 112.0], [6.7, 113.0], [6.8, 114.0], [6.9, 114.0], [7.0, 115.0], [7.1, 115.0], [7.2, 116.0], [7.3, 116.0], [7.4, 117.0], [7.5, 117.0], [7.6, 118.0], [7.7, 119.0], [7.8, 120.0], [7.9, 120.0], [8.0, 121.0], [8.1, 121.0], [8.2, 122.0], [8.3, 122.0], [8.4, 123.0], [8.5, 123.0], [8.6, 124.0], [8.7, 124.0], [8.8, 125.0], [8.9, 125.0], [9.0, 126.0], [9.1, 126.0], [9.2, 127.0], [9.3, 127.0], [9.4, 128.0], [9.5, 128.0], [9.6, 128.0], [9.7, 129.0], [9.8, 129.0], [9.9, 130.0], [10.0, 130.0], [10.1, 131.0], [10.2, 131.0], [10.3, 132.0], [10.4, 132.0], [10.5, 132.0], [10.6, 133.0], [10.7, 133.0], [10.8, 134.0], [10.9, 134.0], [11.0, 135.0], [11.1, 135.0], [11.2, 135.0], [11.3, 136.0], [11.4, 136.0], [11.5, 136.0], [11.6, 137.0], [11.7, 137.0], [11.8, 137.0], [11.9, 138.0], [12.0, 138.0], [12.1, 138.0], [12.2, 139.0], [12.3, 139.0], [12.4, 139.0], [12.5, 139.0], [12.6, 140.0], [12.7, 140.0], [12.8, 140.0], [12.9, 141.0], [13.0, 141.0], [13.1, 142.0], [13.2, 142.0], [13.3, 142.0], [13.4, 143.0], [13.5, 143.0], [13.6, 143.0], [13.7, 143.0], [13.8, 144.0], [13.9, 144.0], [14.0, 144.0], [14.1, 144.0], [14.2, 145.0], [14.3, 145.0], [14.4, 145.0], [14.5, 146.0], [14.6, 146.0], [14.7, 146.0], [14.8, 146.0], [14.9, 147.0], [15.0, 147.0], [15.1, 147.0], [15.2, 148.0], [15.3, 148.0], [15.4, 148.0], [15.5, 148.0], [15.6, 149.0], [15.7, 149.0], [15.8, 149.0], [15.9, 150.0], [16.0, 150.0], [16.1, 150.0], [16.2, 150.0], [16.3, 151.0], [16.4, 151.0], [16.5, 151.0], [16.6, 152.0], [16.7, 152.0], [16.8, 152.0], [16.9, 152.0], [17.0, 153.0], [17.1, 153.0], [17.2, 153.0], [17.3, 154.0], [17.4, 154.0], [17.5, 154.0], [17.6, 154.0], [17.7, 155.0], [17.8, 155.0], [17.9, 155.0], [18.0, 156.0], [18.1, 156.0], [18.2, 156.0], [18.3, 156.0], [18.4, 156.0], [18.5, 157.0], [18.6, 157.0], [18.7, 157.0], [18.8, 157.0], [18.9, 158.0], [19.0, 158.0], [19.1, 158.0], [19.2, 158.0], [19.3, 158.0], [19.4, 159.0], [19.5, 159.0], [19.6, 159.0], [19.7, 159.0], [19.8, 159.0], [19.9, 160.0], [20.0, 160.0], [20.1, 160.0], [20.2, 160.0], [20.3, 160.0], [20.4, 160.0], [20.5, 160.0], [20.6, 161.0], [20.7, 161.0], [20.8, 161.0], [20.9, 161.0], [21.0, 162.0], [21.1, 162.0], [21.2, 162.0], [21.3, 162.0], [21.4, 162.0], [21.5, 163.0], [21.6, 163.0], [21.7, 163.0], [21.8, 163.0], [21.9, 163.0], [22.0, 164.0], [22.1, 164.0], [22.2, 164.0], [22.3, 165.0], [22.4, 165.0], [22.5, 165.0], [22.6, 165.0], [22.7, 166.0], [22.8, 166.0], [22.9, 166.0], [23.0, 166.0], [23.1, 167.0], [23.2, 167.0], [23.3, 167.0], [23.4, 167.0], [23.5, 167.0], [23.6, 168.0], [23.7, 168.0], [23.8, 168.0], [23.9, 168.0], [24.0, 168.0], [24.1, 169.0], [24.2, 169.0], [24.3, 169.0], [24.4, 169.0], [24.5, 169.0], [24.6, 170.0], [24.7, 170.0], [24.8, 170.0], [24.9, 170.0], [25.0, 171.0], [25.1, 171.0], [25.2, 171.0], [25.3, 171.0], [25.4, 172.0], [25.5, 172.0], [25.6, 172.0], [25.7, 172.0], [25.8, 172.0], [25.9, 173.0], [26.0, 173.0], [26.1, 173.0], [26.2, 173.0], [26.3, 173.0], [26.4, 174.0], [26.5, 174.0], [26.6, 174.0], [26.7, 174.0], [26.8, 174.0], [26.9, 174.0], [27.0, 175.0], [27.1, 175.0], [27.2, 175.0], [27.3, 175.0], [27.4, 176.0], [27.5, 176.0], [27.6, 176.0], [27.7, 176.0], [27.8, 176.0], [27.9, 177.0], [28.0, 177.0], [28.1, 177.0], [28.2, 177.0], [28.3, 177.0], [28.4, 177.0], [28.5, 178.0], [28.6, 178.0], [28.7, 178.0], [28.8, 178.0], [28.9, 178.0], [29.0, 179.0], [29.1, 179.0], [29.2, 179.0], [29.3, 179.0], [29.4, 179.0], [29.5, 179.0], [29.6, 180.0], [29.7, 180.0], [29.8, 180.0], [29.9, 180.0], [30.0, 180.0], [30.1, 180.0], [30.2, 181.0], [30.3, 181.0], [30.4, 181.0], [30.5, 181.0], [30.6, 181.0], [30.7, 182.0], [30.8, 182.0], [30.9, 182.0], [31.0, 182.0], [31.1, 182.0], [31.2, 182.0], [31.3, 183.0], [31.4, 183.0], [31.5, 183.0], [31.6, 183.0], [31.7, 183.0], [31.8, 184.0], [31.9, 184.0], [32.0, 184.0], [32.1, 184.0], [32.2, 184.0], [32.3, 184.0], [32.4, 185.0], [32.5, 185.0], [32.6, 185.0], [32.7, 185.0], [32.8, 185.0], [32.9, 186.0], [33.0, 186.0], [33.1, 186.0], [33.2, 186.0], [33.3, 186.0], [33.4, 187.0], [33.5, 187.0], [33.6, 187.0], [33.7, 187.0], [33.8, 187.0], [33.9, 187.0], [34.0, 188.0], [34.1, 188.0], [34.2, 188.0], [34.3, 188.0], [34.4, 188.0], [34.5, 189.0], [34.6, 189.0], [34.7, 189.0], [34.8, 189.0], [34.9, 189.0], [35.0, 189.0], [35.1, 190.0], [35.2, 190.0], [35.3, 190.0], [35.4, 190.0], [35.5, 190.0], [35.6, 191.0], [35.7, 191.0], [35.8, 191.0], [35.9, 191.0], [36.0, 191.0], [36.1, 191.0], [36.2, 192.0], [36.3, 192.0], [36.4, 192.0], [36.5, 192.0], [36.6, 192.0], [36.7, 192.0], [36.8, 193.0], [36.9, 193.0], [37.0, 193.0], [37.1, 193.0], [37.2, 193.0], [37.3, 193.0], [37.4, 193.0], [37.5, 194.0], [37.6, 194.0], [37.7, 194.0], [37.8, 194.0], [37.9, 194.0], [38.0, 194.0], [38.1, 195.0], [38.2, 195.0], [38.3, 195.0], [38.4, 195.0], [38.5, 195.0], [38.6, 195.0], [38.7, 196.0], [38.8, 196.0], [38.9, 196.0], [39.0, 196.0], [39.1, 196.0], [39.2, 196.0], [39.3, 197.0], [39.4, 197.0], [39.5, 197.0], [39.6, 197.0], [39.7, 197.0], [39.8, 198.0], [39.9, 198.0], [40.0, 198.0], [40.1, 198.0], [40.2, 198.0], [40.3, 198.0], [40.4, 199.0], [40.5, 199.0], [40.6, 199.0], [40.7, 199.0], [40.8, 199.0], [40.9, 199.0], [41.0, 200.0], [41.1, 200.0], [41.2, 200.0], [41.3, 200.0], [41.4, 201.0], [41.5, 201.0], [41.6, 201.0], [41.7, 201.0], [41.8, 201.0], [41.9, 201.0], [42.0, 202.0], [42.1, 202.0], [42.2, 202.0], [42.3, 202.0], [42.4, 203.0], [42.5, 203.0], [42.6, 203.0], [42.7, 203.0], [42.8, 203.0], [42.9, 204.0], [43.0, 204.0], [43.1, 204.0], [43.2, 204.0], [43.3, 205.0], [43.4, 205.0], [43.5, 205.0], [43.6, 205.0], [43.7, 206.0], [43.8, 206.0], [43.9, 206.0], [44.0, 206.0], [44.1, 206.0], [44.2, 207.0], [44.3, 207.0], [44.4, 207.0], [44.5, 207.0], [44.6, 208.0], [44.7, 208.0], [44.8, 208.0], [44.9, 208.0], [45.0, 208.0], [45.1, 209.0], [45.2, 209.0], [45.3, 209.0], [45.4, 209.0], [45.5, 209.0], [45.6, 210.0], [45.7, 210.0], [45.8, 210.0], [45.9, 210.0], [46.0, 210.0], [46.1, 211.0], [46.2, 211.0], [46.3, 211.0], [46.4, 211.0], [46.5, 211.0], [46.6, 212.0], [46.7, 212.0], [46.8, 212.0], [46.9, 212.0], [47.0, 213.0], [47.1, 213.0], [47.2, 213.0], [47.3, 213.0], [47.4, 213.0], [47.5, 214.0], [47.6, 214.0], [47.7, 214.0], [47.8, 214.0], [47.9, 214.0], [48.0, 215.0], [48.1, 215.0], [48.2, 215.0], [48.3, 215.0], [48.4, 216.0], [48.5, 216.0], [48.6, 216.0], [48.7, 216.0], [48.8, 217.0], [48.9, 217.0], [49.0, 217.0], [49.1, 217.0], [49.2, 217.0], [49.3, 218.0], [49.4, 218.0], [49.5, 218.0], [49.6, 218.0], [49.7, 219.0], [49.8, 219.0], [49.9, 219.0], [50.0, 219.0], [50.1, 220.0], [50.2, 220.0], [50.3, 220.0], [50.4, 221.0], [50.5, 221.0], [50.6, 221.0], [50.7, 221.0], [50.8, 221.0], [50.9, 222.0], [51.0, 222.0], [51.1, 222.0], [51.2, 222.0], [51.3, 223.0], [51.4, 223.0], [51.5, 223.0], [51.6, 224.0], [51.7, 224.0], [51.8, 224.0], [51.9, 224.0], [52.0, 225.0], [52.1, 225.0], [52.2, 225.0], [52.3, 225.0], [52.4, 226.0], [52.5, 226.0], [52.6, 226.0], [52.7, 227.0], [52.8, 227.0], [52.9, 227.0], [53.0, 228.0], [53.1, 228.0], [53.2, 228.0], [53.3, 229.0], [53.4, 229.0], [53.5, 229.0], [53.6, 230.0], [53.7, 230.0], [53.8, 230.0], [53.9, 231.0], [54.0, 231.0], [54.1, 231.0], [54.2, 232.0], [54.3, 232.0], [54.4, 232.0], [54.5, 232.0], [54.6, 233.0], [54.7, 233.0], [54.8, 234.0], [54.9, 234.0], [55.0, 234.0], [55.1, 234.0], [55.2, 235.0], [55.3, 235.0], [55.4, 235.0], [55.5, 235.0], [55.6, 235.0], [55.7, 236.0], [55.8, 236.0], [55.9, 236.0], [56.0, 237.0], [56.1, 237.0], [56.2, 237.0], [56.3, 238.0], [56.4, 238.0], [56.5, 238.0], [56.6, 239.0], [56.7, 239.0], [56.8, 239.0], [56.9, 240.0], [57.0, 240.0], [57.1, 240.0], [57.2, 241.0], [57.3, 241.0], [57.4, 241.0], [57.5, 242.0], [57.6, 242.0], [57.7, 242.0], [57.8, 242.0], [57.9, 243.0], [58.0, 243.0], [58.1, 243.0], [58.2, 244.0], [58.3, 244.0], [58.4, 244.0], [58.5, 245.0], [58.6, 245.0], [58.7, 246.0], [58.8, 246.0], [58.9, 246.0], [59.0, 247.0], [59.1, 247.0], [59.2, 247.0], [59.3, 248.0], [59.4, 248.0], [59.5, 248.0], [59.6, 249.0], [59.7, 249.0], [59.8, 250.0], [59.9, 250.0], [60.0, 250.0], [60.1, 251.0], [60.2, 251.0], [60.3, 251.0], [60.4, 251.0], [60.5, 252.0], [60.6, 252.0], [60.7, 252.0], [60.8, 252.0], [60.9, 253.0], [61.0, 253.0], [61.1, 254.0], [61.2, 254.0], [61.3, 254.0], [61.4, 255.0], [61.5, 255.0], [61.6, 255.0], [61.7, 256.0], [61.8, 256.0], [61.9, 256.0], [62.0, 257.0], [62.1, 257.0], [62.2, 257.0], [62.3, 258.0], [62.4, 258.0], [62.5, 258.0], [62.6, 259.0], [62.7, 259.0], [62.8, 260.0], [62.9, 260.0], [63.0, 260.0], [63.1, 261.0], [63.2, 261.0], [63.3, 261.0], [63.4, 262.0], [63.5, 262.0], [63.6, 263.0], [63.7, 263.0], [63.8, 263.0], [63.9, 264.0], [64.0, 264.0], [64.1, 265.0], [64.2, 265.0], [64.3, 265.0], [64.4, 266.0], [64.5, 266.0], [64.6, 267.0], [64.7, 267.0], [64.8, 268.0], [64.9, 268.0], [65.0, 268.0], [65.1, 269.0], [65.2, 269.0], [65.3, 270.0], [65.4, 270.0], [65.5, 270.0], [65.6, 270.0], [65.7, 271.0], [65.8, 271.0], [65.9, 272.0], [66.0, 272.0], [66.1, 273.0], [66.2, 273.0], [66.3, 273.0], [66.4, 274.0], [66.5, 274.0], [66.6, 275.0], [66.7, 275.0], [66.8, 276.0], [66.9, 276.0], [67.0, 276.0], [67.1, 277.0], [67.2, 277.0], [67.3, 278.0], [67.4, 278.0], [67.5, 278.0], [67.6, 279.0], [67.7, 279.0], [67.8, 280.0], [67.9, 280.0], [68.0, 281.0], [68.1, 281.0], [68.2, 282.0], [68.3, 282.0], [68.4, 283.0], [68.5, 283.0], [68.6, 284.0], [68.7, 284.0], [68.8, 285.0], [68.9, 285.0], [69.0, 285.0], [69.1, 286.0], [69.2, 286.0], [69.3, 287.0], [69.4, 287.0], [69.5, 288.0], [69.6, 288.0], [69.7, 288.0], [69.8, 289.0], [69.9, 289.0], [70.0, 290.0], [70.1, 290.0], [70.2, 290.0], [70.3, 291.0], [70.4, 291.0], [70.5, 292.0], [70.6, 292.0], [70.7, 293.0], [70.8, 293.0], [70.9, 294.0], [71.0, 294.0], [71.1, 295.0], [71.2, 295.0], [71.3, 296.0], [71.4, 296.0], [71.5, 297.0], [71.6, 297.0], [71.7, 297.0], [71.8, 298.0], [71.9, 298.0], [72.0, 299.0], [72.1, 300.0], [72.2, 300.0], [72.3, 301.0], [72.4, 301.0], [72.5, 302.0], [72.6, 302.0], [72.7, 303.0], [72.8, 303.0], [72.9, 304.0], [73.0, 304.0], [73.1, 305.0], [73.2, 305.0], [73.3, 305.0], [73.4, 306.0], [73.5, 306.0], [73.6, 307.0], [73.7, 307.0], [73.8, 308.0], [73.9, 308.0], [74.0, 309.0], [74.1, 309.0], [74.2, 310.0], [74.3, 310.0], [74.4, 311.0], [74.5, 311.0], [74.6, 312.0], [74.7, 312.0], [74.8, 313.0], [74.9, 313.0], [75.0, 314.0], [75.1, 314.0], [75.2, 315.0], [75.3, 315.0], [75.4, 316.0], [75.5, 316.0], [75.6, 317.0], [75.7, 317.0], [75.8, 318.0], [75.9, 319.0], [76.0, 319.0], [76.1, 320.0], [76.2, 320.0], [76.3, 320.0], [76.4, 321.0], [76.5, 321.0], [76.6, 322.0], [76.7, 323.0], [76.8, 323.0], [76.9, 324.0], [77.0, 325.0], [77.1, 325.0], [77.2, 326.0], [77.3, 326.0], [77.4, 327.0], [77.5, 328.0], [77.6, 328.0], [77.7, 329.0], [77.8, 330.0], [77.9, 330.0], [78.0, 331.0], [78.1, 332.0], [78.2, 332.0], [78.3, 333.0], [78.4, 334.0], [78.5, 335.0], [78.6, 335.0], [78.7, 336.0], [78.8, 337.0], [78.9, 337.0], [79.0, 338.0], [79.1, 338.0], [79.2, 339.0], [79.3, 340.0], [79.4, 341.0], [79.5, 342.0], [79.6, 342.0], [79.7, 343.0], [79.8, 343.0], [79.9, 344.0], [80.0, 345.0], [80.1, 345.0], [80.2, 346.0], [80.3, 347.0], [80.4, 348.0], [80.5, 348.0], [80.6, 349.0], [80.7, 350.0], [80.8, 351.0], [80.9, 351.0], [81.0, 352.0], [81.1, 353.0], [81.2, 353.0], [81.3, 354.0], [81.4, 355.0], [81.5, 355.0], [81.6, 356.0], [81.7, 356.0], [81.8, 357.0], [81.9, 357.0], [82.0, 358.0], [82.1, 359.0], [82.2, 360.0], [82.3, 360.0], [82.4, 361.0], [82.5, 361.0], [82.6, 362.0], [82.7, 362.0], [82.8, 363.0], [82.9, 364.0], [83.0, 365.0], [83.1, 365.0], [83.2, 366.0], [83.3, 367.0], [83.4, 367.0], [83.5, 368.0], [83.6, 368.0], [83.7, 369.0], [83.8, 369.0], [83.9, 370.0], [84.0, 371.0], [84.1, 372.0], [84.2, 373.0], [84.3, 373.0], [84.4, 374.0], [84.5, 374.0], [84.6, 375.0], [84.7, 376.0], [84.8, 376.0], [84.9, 377.0], [85.0, 378.0], [85.1, 379.0], [85.2, 380.0], [85.3, 380.0], [85.4, 381.0], [85.5, 382.0], [85.6, 382.0], [85.7, 383.0], [85.8, 384.0], [85.9, 385.0], [86.0, 386.0], [86.1, 386.0], [86.2, 388.0], [86.3, 389.0], [86.4, 390.0], [86.5, 390.0], [86.6, 391.0], [86.7, 392.0], [86.8, 393.0], [86.9, 394.0], [87.0, 395.0], [87.1, 395.0], [87.2, 396.0], [87.3, 397.0], [87.4, 397.0], [87.5, 398.0], [87.6, 398.0], [87.7, 399.0], [87.8, 400.0], [87.9, 400.0], [88.0, 401.0], [88.1, 401.0], [88.2, 402.0], [88.3, 403.0], [88.4, 404.0], [88.5, 404.0], [88.6, 405.0], [88.7, 406.0], [88.8, 406.0], [88.9, 407.0], [89.0, 408.0], [89.1, 409.0], [89.2, 410.0], [89.3, 410.0], [89.4, 411.0], [89.5, 412.0], [89.6, 413.0], [89.7, 414.0], [89.8, 415.0], [89.9, 416.0], [90.0, 417.0], [90.1, 418.0], [90.2, 418.0], [90.3, 419.0], [90.4, 420.0], [90.5, 421.0], [90.6, 421.0], [90.7, 422.0], [90.8, 423.0], [90.9, 423.0], [91.0, 424.0], [91.1, 424.0], [91.2, 425.0], [91.3, 426.0], [91.4, 427.0], [91.5, 428.0], [91.6, 428.0], [91.7, 429.0], [91.8, 430.0], [91.9, 431.0], [92.0, 432.0], [92.1, 432.0], [92.2, 433.0], [92.3, 434.0], [92.4, 435.0], [92.5, 436.0], [92.6, 436.0], [92.7, 437.0], [92.8, 438.0], [92.9, 439.0], [93.0, 440.0], [93.1, 441.0], [93.2, 442.0], [93.3, 443.0], [93.4, 445.0], [93.5, 446.0], [93.6, 446.0], [93.7, 447.0], [93.8, 448.0], [93.9, 449.0], [94.0, 450.0], [94.1, 451.0], [94.2, 452.0], [94.3, 453.0], [94.4, 454.0], [94.5, 455.0], [94.6, 456.0], [94.7, 457.0], [94.8, 458.0], [94.9, 459.0], [95.0, 461.0], [95.1, 462.0], [95.2, 464.0], [95.3, 465.0], [95.4, 466.0], [95.5, 466.0], [95.6, 468.0], [95.7, 469.0], [95.8, 470.0], [95.9, 471.0], [96.0, 472.0], [96.1, 473.0], [96.2, 475.0], [96.3, 477.0], [96.4, 479.0], [96.5, 481.0], [96.6, 483.0], [96.7, 485.0], [96.8, 487.0], [96.9, 489.0], [97.0, 490.0], [97.1, 491.0], [97.2, 493.0], [97.3, 494.0], [97.4, 496.0], [97.5, 497.0], [97.6, 499.0], [97.7, 500.0], [97.8, 503.0], [97.9, 504.0], [98.0, 506.0], [98.1, 508.0], [98.2, 512.0], [98.3, 516.0], [98.4, 519.0], [98.5, 522.0], [98.6, 525.0], [98.7, 528.0], [98.8, 532.0], [98.9, 535.0], [99.0, 540.0], [99.1, 543.0], [99.2, 550.0], [99.3, 556.0], [99.4, 561.0], [99.5, 569.0], [99.6, 576.0], [99.7, 581.0], [99.8, 598.0], [99.9, 614.0], [100.0, 794.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 5.0, "minX": 0.0, "maxY": 8368.0, "series": [{"data": [[0.0, 1108.0], [600.0, 38.0], [300.0, 3631.0], [700.0, 5.0], [400.0, 2285.0], [100.0, 8368.0], [200.0, 7227.0], [500.0, 505.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 700.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 529.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 22638.0, "series": [{"data": [[0.0, 22638.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 529.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 40.6080327259204, "minX": 1.79686848E12, "maxY": 50.0, "series": [{"data": [[1.79686848E12, 40.6080327259204], [1.79686854E12, 50.0], [1.7968686E12, 49.86698858647937]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968686E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 75.73333333333335, "minX": 4.0, "maxY": 558.3333333333333, "series": [{"data": [[32.0, 163.79999999999998], [33.0, 167.16666666666669], [34.0, 180.37499999999997], [35.0, 240.33333333333331], [36.0, 206.375], [37.0, 206.4102564102564], [38.0, 193.17499999999998], [39.0, 176.58333333333334], [40.0, 185.19512195121945], [41.0, 244.00000000000003], [42.0, 353.8333333333333], [43.0, 464.6], [44.0, 558.3333333333333], [45.0, 393.0487804878049], [46.0, 226.1], [47.0, 235.75], [48.0, 458.2352941176471], [49.0, 426.02564102564094], [50.0, 251.00009135757307], [4.0, 351.5], [6.0, 383.0], [7.0, 427.6666666666667], [8.0, 134.5625], [9.0, 75.73333333333335], [10.0, 152.8125], [11.0, 186.0], [12.0, 98.56000000000002], [13.0, 135.6521739130435], [14.0, 105.19354838709678], [15.0, 94.51724137931036], [16.0, 122.9375], [17.0, 114.20689655172414], [18.0, 106.5294117647059], [19.0, 132.03448275862067], [20.0, 168.32142857142856], [21.0, 131.99999999999994], [22.0, 178.91304347826087], [23.0, 126.8809523809524], [24.0, 125.84615384615385], [25.0, 169.8125], [26.0, 177.8666666666667], [27.0, 216.4], [28.0, 298.2857142857143], [29.0, 224.88235294117644], [30.0, 161.85365853658536], [31.0, 157.24324324324323]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.857556006388265, 248.16886087969957]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 7977.366666666667, "minX": 1.79686848E12, "maxY": 52437.51666666667, "series": [{"data": [[1.79686848E12, 12406.65], [1.79686854E12, 52437.51666666667], [1.7968686E12, 42038.416666666664]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686848E12, 7977.366666666667], [1.79686854E12, 33719.13333333333], [1.7968686E12, 27032.266666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968686E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 233.21755299367788, "minX": 1.79686848E12, "maxY": 263.62282245293056, "series": [{"data": [[1.79686848E12, 233.21755299367788], [1.79686854E12, 263.62282245293056], [1.7968686E12, 233.30432396839396]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968686E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 233.19338043882482, "minX": 1.79686848E12, "maxY": 263.6157839169463, "series": [{"data": [[1.79686848E12, 233.19338043882482], [1.79686854E12, 263.6157839169463], [1.7968686E12, 233.29850746268627]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968686E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79686848E12, "maxY": 3.334325027891403, "series": [{"data": [[1.79686848E12, 3.334325027891403], [1.79686854E12, 0.7830371282773209], [1.7968686E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968686E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 38.0, "minX": 1.79686848E12, "maxY": 794.0, "series": [{"data": [[1.79686848E12, 794.0], [1.79686854E12, 772.0], [1.7968686E12, 574.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686848E12, 393.0], [1.79686854E12, 439.0], [1.7968686E12, 397.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686848E12, 541.1999999999998], [1.79686854E12, 562.0], [1.7968686E12, 488.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686848E12, 451.0], [1.79686854E12, 488.0], [1.7968686E12, 429.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686848E12, 38.0], [1.79686854E12, 54.0], [1.7968686E12, 46.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686848E12, 214.0], [1.79686854E12, 235.0], [1.7968686E12, 203.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968686E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 69.5, "minX": 26.0, "maxY": 556.5, "series": [{"data": [[26.0, 69.5], [93.0, 103.0], [98.0, 556.5], [99.0, 335.0], [102.0, 439.0], [107.0, 449.0], [108.0, 455.0], [110.0, 444.5], [111.0, 440.0], [113.0, 440.0], [114.0, 397.5], [119.0, 452.0], [123.0, 435.0], [121.0, 418.0], [126.0, 305.0], [125.0, 195.0], [132.0, 334.5], [135.0, 387.0], [131.0, 431.0], [130.0, 373.5], [137.0, 311.0], [141.0, 352.0], [136.0, 259.5], [138.0, 319.0], [143.0, 341.0], [148.0, 93.0], [147.0, 314.0], [157.0, 308.0], [156.0, 327.0], [164.0, 343.5], [160.0, 246.0], [166.0, 197.5], [167.0, 264.0], [161.0, 281.0], [169.0, 122.0], [172.0, 289.0], [175.0, 221.0], [168.0, 240.0], [178.0, 193.0], [182.0, 265.0], [181.0, 254.0], [179.0, 235.5], [180.0, 316.5], [184.0, 292.0], [189.0, 250.0], [185.0, 270.0], [188.0, 245.0], [197.0, 158.0], [199.0, 246.0], [195.0, 235.0], [193.0, 252.5], [192.0, 242.0], [198.0, 206.5], [194.0, 235.0], [201.0, 257.0], [205.0, 221.0], [206.0, 225.0], [204.0, 231.0], [207.0, 185.0], [200.0, 235.5], [214.0, 216.0], [210.0, 254.5], [213.0, 222.0], [209.0, 192.0], [221.0, 215.0], [222.0, 217.0], [219.0, 242.0], [220.0, 203.5], [231.0, 220.0], [230.0, 199.0], [224.0, 215.0], [229.0, 162.0], [235.0, 204.0], [242.0, 180.0], [247.0, 190.0], [240.0, 190.0], [246.0, 191.0], [241.0, 217.0], [245.0, 203.0], [253.0, 168.0], [254.0, 191.0], [251.0, 191.0], [271.0, 192.0], [257.0, 178.0], [267.0, 181.0], [266.0, 180.0], [265.0, 183.0], [284.0, 148.0], [273.0, 148.0], [287.0, 191.0], [280.0, 163.0], [294.0, 141.0], [308.0, 168.5], [328.0, 132.5], [330.0, 145.5], [321.0, 92.0], [384.0, 143.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 384.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 69.5, "minX": 26.0, "maxY": 556.0, "series": [{"data": [[26.0, 69.5], [93.0, 103.0], [98.0, 556.0], [99.0, 335.0], [102.0, 439.0], [107.0, 449.0], [108.0, 455.0], [110.0, 444.5], [111.0, 440.0], [113.0, 440.0], [114.0, 397.5], [119.0, 452.0], [123.0, 435.0], [121.0, 418.0], [126.0, 305.0], [125.0, 195.0], [132.0, 334.5], [135.0, 387.0], [131.0, 431.0], [130.0, 373.5], [137.0, 311.0], [141.0, 352.0], [136.0, 259.5], [138.0, 319.0], [143.0, 341.0], [148.0, 93.0], [147.0, 314.0], [157.0, 308.0], [156.0, 327.0], [164.0, 343.5], [160.0, 246.0], [166.0, 197.5], [167.0, 264.0], [161.0, 281.0], [169.0, 122.0], [172.0, 289.0], [175.0, 221.0], [168.0, 240.0], [178.0, 193.0], [182.0, 265.0], [181.0, 254.0], [179.0, 235.5], [180.0, 316.5], [184.0, 292.0], [189.0, 250.0], [185.0, 270.0], [188.0, 245.0], [197.0, 158.0], [199.0, 246.0], [195.0, 235.0], [193.0, 252.5], [192.0, 242.0], [198.0, 206.5], [194.0, 235.0], [201.0, 257.0], [205.0, 221.0], [206.0, 225.0], [204.0, 231.0], [207.0, 185.0], [200.0, 235.5], [214.0, 216.0], [210.0, 254.5], [213.0, 222.0], [209.0, 192.0], [221.0, 215.0], [222.0, 217.0], [219.0, 242.0], [220.0, 203.5], [231.0, 220.0], [230.0, 199.0], [224.0, 215.0], [229.0, 162.0], [235.0, 204.0], [242.0, 180.0], [247.0, 190.0], [240.0, 190.0], [246.0, 191.0], [241.0, 217.0], [245.0, 203.0], [253.0, 168.0], [254.0, 191.0], [251.0, 191.0], [271.0, 192.0], [257.0, 178.0], [267.0, 181.0], [266.0, 180.0], [265.0, 183.0], [284.0, 148.0], [273.0, 148.0], [287.0, 191.0], [280.0, 163.0], [294.0, 141.0], [308.0, 168.5], [328.0, 132.5], [330.0, 145.5], [321.0, 92.0], [384.0, 143.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 384.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 45.65, "minX": 1.79686848E12, "maxY": 189.43333333333334, "series": [{"data": [[1.79686848E12, 45.65], [1.79686854E12, 189.43333333333334], [1.7968686E12, 151.03333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968686E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 44.81666666666667, "minX": 1.79686848E12, "maxY": 189.43333333333334, "series": [{"data": [[1.79686848E12, 44.81666666666667], [1.79686854E12, 189.43333333333334], [1.7968686E12, 151.86666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968686E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 44.81666666666667, "minX": 1.79686848E12, "maxY": 189.43333333333334, "series": [{"data": [[1.79686848E12, 44.81666666666667], [1.79686854E12, 189.43333333333334], [1.7968686E12, 151.86666666666667]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968686E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 44.81666666666667, "minX": 1.79686848E12, "maxY": 189.43333333333334, "series": [{"data": [[1.79686848E12, 44.81666666666667], [1.79686854E12, 189.43333333333334], [1.7968686E12, 151.86666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968686E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

