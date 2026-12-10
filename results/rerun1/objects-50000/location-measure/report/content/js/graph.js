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
        data: {"result": {"minY": 41.0, "minX": 0.0, "maxY": 763.0, "series": [{"data": [[0.0, 41.0], [0.1, 49.0], [0.2, 50.0], [0.3, 52.0], [0.4, 53.0], [0.5, 54.0], [0.6, 56.0], [0.7, 58.0], [0.8, 59.0], [0.9, 62.0], [1.0, 64.0], [1.1, 66.0], [1.2, 68.0], [1.3, 69.0], [1.4, 71.0], [1.5, 72.0], [1.6, 73.0], [1.7, 75.0], [1.8, 77.0], [1.9, 78.0], [2.0, 79.0], [2.1, 81.0], [2.2, 82.0], [2.3, 84.0], [2.4, 86.0], [2.5, 88.0], [2.6, 89.0], [2.7, 91.0], [2.8, 92.0], [2.9, 93.0], [3.0, 95.0], [3.1, 96.0], [3.2, 97.0], [3.3, 99.0], [3.4, 100.0], [3.5, 101.0], [3.6, 102.0], [3.7, 103.0], [3.8, 104.0], [3.9, 105.0], [4.0, 106.0], [4.1, 107.0], [4.2, 108.0], [4.3, 109.0], [4.4, 110.0], [4.5, 111.0], [4.6, 112.0], [4.7, 114.0], [4.8, 115.0], [4.9, 116.0], [5.0, 117.0], [5.1, 118.0], [5.2, 119.0], [5.3, 121.0], [5.4, 122.0], [5.5, 123.0], [5.6, 124.0], [5.7, 124.0], [5.8, 125.0], [5.9, 126.0], [6.0, 127.0], [6.1, 128.0], [6.2, 128.0], [6.3, 129.0], [6.4, 130.0], [6.5, 131.0], [6.6, 131.0], [6.7, 132.0], [6.8, 133.0], [6.9, 134.0], [7.0, 134.0], [7.1, 135.0], [7.2, 136.0], [7.3, 136.0], [7.4, 137.0], [7.5, 138.0], [7.6, 138.0], [7.7, 139.0], [7.8, 139.0], [7.9, 140.0], [8.0, 141.0], [8.1, 142.0], [8.2, 143.0], [8.3, 144.0], [8.4, 144.0], [8.5, 145.0], [8.6, 145.0], [8.7, 146.0], [8.8, 146.0], [8.9, 147.0], [9.0, 147.0], [9.1, 148.0], [9.2, 149.0], [9.3, 149.0], [9.4, 149.0], [9.5, 150.0], [9.6, 150.0], [9.7, 151.0], [9.8, 152.0], [9.9, 152.0], [10.0, 153.0], [10.1, 153.0], [10.2, 154.0], [10.3, 154.0], [10.4, 155.0], [10.5, 155.0], [10.6, 156.0], [10.7, 156.0], [10.8, 157.0], [10.9, 157.0], [11.0, 158.0], [11.1, 158.0], [11.2, 159.0], [11.3, 159.0], [11.4, 159.0], [11.5, 160.0], [11.6, 160.0], [11.7, 161.0], [11.8, 161.0], [11.9, 161.0], [12.0, 162.0], [12.1, 162.0], [12.2, 163.0], [12.3, 163.0], [12.4, 163.0], [12.5, 164.0], [12.6, 164.0], [12.7, 165.0], [12.8, 165.0], [12.9, 165.0], [13.0, 165.0], [13.1, 166.0], [13.2, 166.0], [13.3, 167.0], [13.4, 167.0], [13.5, 167.0], [13.6, 167.0], [13.7, 168.0], [13.8, 168.0], [13.9, 168.0], [14.0, 169.0], [14.1, 169.0], [14.2, 169.0], [14.3, 169.0], [14.4, 170.0], [14.5, 170.0], [14.6, 170.0], [14.7, 171.0], [14.8, 171.0], [14.9, 171.0], [15.0, 171.0], [15.1, 171.0], [15.2, 172.0], [15.3, 172.0], [15.4, 172.0], [15.5, 172.0], [15.6, 172.0], [15.7, 173.0], [15.8, 173.0], [15.9, 173.0], [16.0, 173.0], [16.1, 173.0], [16.2, 174.0], [16.3, 174.0], [16.4, 174.0], [16.5, 174.0], [16.6, 174.0], [16.7, 175.0], [16.8, 175.0], [16.9, 175.0], [17.0, 175.0], [17.1, 175.0], [17.2, 176.0], [17.3, 176.0], [17.4, 176.0], [17.5, 176.0], [17.6, 177.0], [17.7, 177.0], [17.8, 177.0], [17.9, 177.0], [18.0, 178.0], [18.1, 178.0], [18.2, 178.0], [18.3, 178.0], [18.4, 179.0], [18.5, 179.0], [18.6, 179.0], [18.7, 179.0], [18.8, 179.0], [18.9, 180.0], [19.0, 180.0], [19.1, 180.0], [19.2, 180.0], [19.3, 181.0], [19.4, 181.0], [19.5, 181.0], [19.6, 181.0], [19.7, 181.0], [19.8, 182.0], [19.9, 182.0], [20.0, 182.0], [20.1, 182.0], [20.2, 182.0], [20.3, 183.0], [20.4, 183.0], [20.5, 183.0], [20.6, 183.0], [20.7, 183.0], [20.8, 184.0], [20.9, 184.0], [21.0, 184.0], [21.1, 184.0], [21.2, 185.0], [21.3, 185.0], [21.4, 185.0], [21.5, 185.0], [21.6, 185.0], [21.7, 185.0], [21.8, 186.0], [21.9, 186.0], [22.0, 186.0], [22.1, 186.0], [22.2, 186.0], [22.3, 187.0], [22.4, 187.0], [22.5, 187.0], [22.6, 187.0], [22.7, 187.0], [22.8, 187.0], [22.9, 188.0], [23.0, 188.0], [23.1, 188.0], [23.2, 188.0], [23.3, 188.0], [23.4, 189.0], [23.5, 189.0], [23.6, 189.0], [23.7, 189.0], [23.8, 189.0], [23.9, 190.0], [24.0, 190.0], [24.1, 190.0], [24.2, 190.0], [24.3, 190.0], [24.4, 190.0], [24.5, 191.0], [24.6, 191.0], [24.7, 191.0], [24.8, 191.0], [24.9, 191.0], [25.0, 191.0], [25.1, 192.0], [25.2, 192.0], [25.3, 192.0], [25.4, 192.0], [25.5, 192.0], [25.6, 192.0], [25.7, 193.0], [25.8, 193.0], [25.9, 193.0], [26.0, 193.0], [26.1, 193.0], [26.2, 194.0], [26.3, 194.0], [26.4, 194.0], [26.5, 194.0], [26.6, 194.0], [26.7, 194.0], [26.8, 195.0], [26.9, 195.0], [27.0, 195.0], [27.1, 195.0], [27.2, 195.0], [27.3, 195.0], [27.4, 196.0], [27.5, 196.0], [27.6, 196.0], [27.7, 196.0], [27.8, 196.0], [27.9, 196.0], [28.0, 197.0], [28.1, 197.0], [28.2, 197.0], [28.3, 197.0], [28.4, 197.0], [28.5, 197.0], [28.6, 197.0], [28.7, 197.0], [28.8, 198.0], [28.9, 198.0], [29.0, 198.0], [29.1, 198.0], [29.2, 198.0], [29.3, 198.0], [29.4, 198.0], [29.5, 199.0], [29.6, 199.0], [29.7, 199.0], [29.8, 199.0], [29.9, 199.0], [30.0, 199.0], [30.1, 199.0], [30.2, 200.0], [30.3, 200.0], [30.4, 200.0], [30.5, 200.0], [30.6, 200.0], [30.7, 200.0], [30.8, 200.0], [30.9, 201.0], [31.0, 201.0], [31.1, 201.0], [31.2, 201.0], [31.3, 201.0], [31.4, 201.0], [31.5, 202.0], [31.6, 202.0], [31.7, 202.0], [31.8, 202.0], [31.9, 202.0], [32.0, 203.0], [32.1, 203.0], [32.2, 203.0], [32.3, 203.0], [32.4, 203.0], [32.5, 203.0], [32.6, 203.0], [32.7, 204.0], [32.8, 204.0], [32.9, 204.0], [33.0, 204.0], [33.1, 204.0], [33.2, 204.0], [33.3, 204.0], [33.4, 205.0], [33.5, 205.0], [33.6, 205.0], [33.7, 205.0], [33.8, 205.0], [33.9, 205.0], [34.0, 206.0], [34.1, 206.0], [34.2, 206.0], [34.3, 206.0], [34.4, 206.0], [34.5, 207.0], [34.6, 207.0], [34.7, 207.0], [34.8, 207.0], [34.9, 207.0], [35.0, 208.0], [35.1, 208.0], [35.2, 208.0], [35.3, 208.0], [35.4, 208.0], [35.5, 209.0], [35.6, 209.0], [35.7, 209.0], [35.8, 209.0], [35.9, 209.0], [36.0, 210.0], [36.1, 210.0], [36.2, 210.0], [36.3, 210.0], [36.4, 210.0], [36.5, 211.0], [36.6, 211.0], [36.7, 211.0], [36.8, 211.0], [36.9, 212.0], [37.0, 212.0], [37.1, 212.0], [37.2, 212.0], [37.3, 212.0], [37.4, 213.0], [37.5, 213.0], [37.6, 213.0], [37.7, 213.0], [37.8, 214.0], [37.9, 214.0], [38.0, 214.0], [38.1, 214.0], [38.2, 214.0], [38.3, 214.0], [38.4, 215.0], [38.5, 215.0], [38.6, 215.0], [38.7, 215.0], [38.8, 215.0], [38.9, 216.0], [39.0, 216.0], [39.1, 216.0], [39.2, 216.0], [39.3, 216.0], [39.4, 216.0], [39.5, 217.0], [39.6, 217.0], [39.7, 217.0], [39.8, 217.0], [39.9, 217.0], [40.0, 218.0], [40.1, 218.0], [40.2, 218.0], [40.3, 218.0], [40.4, 218.0], [40.5, 218.0], [40.6, 219.0], [40.7, 219.0], [40.8, 219.0], [40.9, 219.0], [41.0, 219.0], [41.1, 219.0], [41.2, 220.0], [41.3, 220.0], [41.4, 220.0], [41.5, 220.0], [41.6, 220.0], [41.7, 221.0], [41.8, 221.0], [41.9, 221.0], [42.0, 221.0], [42.1, 221.0], [42.2, 222.0], [42.3, 222.0], [42.4, 222.0], [42.5, 222.0], [42.6, 222.0], [42.7, 222.0], [42.8, 223.0], [42.9, 223.0], [43.0, 223.0], [43.1, 223.0], [43.2, 224.0], [43.3, 224.0], [43.4, 224.0], [43.5, 224.0], [43.6, 224.0], [43.7, 225.0], [43.8, 225.0], [43.9, 225.0], [44.0, 225.0], [44.1, 225.0], [44.2, 225.0], [44.3, 226.0], [44.4, 226.0], [44.5, 226.0], [44.6, 226.0], [44.7, 226.0], [44.8, 227.0], [44.9, 227.0], [45.0, 227.0], [45.1, 227.0], [45.2, 228.0], [45.3, 228.0], [45.4, 228.0], [45.5, 228.0], [45.6, 228.0], [45.7, 229.0], [45.8, 229.0], [45.9, 229.0], [46.0, 229.0], [46.1, 229.0], [46.2, 230.0], [46.3, 230.0], [46.4, 230.0], [46.5, 230.0], [46.6, 230.0], [46.7, 231.0], [46.8, 231.0], [46.9, 231.0], [47.0, 231.0], [47.1, 232.0], [47.2, 232.0], [47.3, 232.0], [47.4, 232.0], [47.5, 232.0], [47.6, 233.0], [47.7, 233.0], [47.8, 233.0], [47.9, 234.0], [48.0, 234.0], [48.1, 234.0], [48.2, 234.0], [48.3, 234.0], [48.4, 235.0], [48.5, 235.0], [48.6, 235.0], [48.7, 235.0], [48.8, 235.0], [48.9, 236.0], [49.0, 236.0], [49.1, 236.0], [49.2, 236.0], [49.3, 237.0], [49.4, 237.0], [49.5, 237.0], [49.6, 237.0], [49.7, 238.0], [49.8, 238.0], [49.9, 238.0], [50.0, 238.0], [50.1, 239.0], [50.2, 239.0], [50.3, 239.0], [50.4, 239.0], [50.5, 240.0], [50.6, 240.0], [50.7, 240.0], [50.8, 240.0], [50.9, 241.0], [51.0, 241.0], [51.1, 241.0], [51.2, 241.0], [51.3, 241.0], [51.4, 242.0], [51.5, 242.0], [51.6, 242.0], [51.7, 242.0], [51.8, 243.0], [51.9, 243.0], [52.0, 243.0], [52.1, 243.0], [52.2, 244.0], [52.3, 244.0], [52.4, 244.0], [52.5, 245.0], [52.6, 245.0], [52.7, 245.0], [52.8, 245.0], [52.9, 246.0], [53.0, 246.0], [53.1, 246.0], [53.2, 246.0], [53.3, 247.0], [53.4, 247.0], [53.5, 247.0], [53.6, 248.0], [53.7, 248.0], [53.8, 248.0], [53.9, 249.0], [54.0, 249.0], [54.1, 249.0], [54.2, 249.0], [54.3, 250.0], [54.4, 250.0], [54.5, 250.0], [54.6, 251.0], [54.7, 251.0], [54.8, 251.0], [54.9, 251.0], [55.0, 252.0], [55.1, 252.0], [55.2, 252.0], [55.3, 253.0], [55.4, 253.0], [55.5, 253.0], [55.6, 254.0], [55.7, 254.0], [55.8, 254.0], [55.9, 254.0], [56.0, 255.0], [56.1, 255.0], [56.2, 255.0], [56.3, 255.0], [56.4, 256.0], [56.5, 256.0], [56.6, 256.0], [56.7, 256.0], [56.8, 257.0], [56.9, 257.0], [57.0, 257.0], [57.1, 257.0], [57.2, 258.0], [57.3, 258.0], [57.4, 258.0], [57.5, 258.0], [57.6, 259.0], [57.7, 259.0], [57.8, 259.0], [57.9, 260.0], [58.0, 260.0], [58.1, 260.0], [58.2, 261.0], [58.3, 261.0], [58.4, 261.0], [58.5, 262.0], [58.6, 262.0], [58.7, 262.0], [58.8, 263.0], [58.9, 263.0], [59.0, 263.0], [59.1, 264.0], [59.2, 264.0], [59.3, 264.0], [59.4, 264.0], [59.5, 265.0], [59.6, 265.0], [59.7, 265.0], [59.8, 266.0], [59.9, 266.0], [60.0, 266.0], [60.1, 267.0], [60.2, 267.0], [60.3, 268.0], [60.4, 268.0], [60.5, 268.0], [60.6, 268.0], [60.7, 269.0], [60.8, 269.0], [60.9, 270.0], [61.0, 270.0], [61.1, 270.0], [61.2, 270.0], [61.3, 271.0], [61.4, 271.0], [61.5, 271.0], [61.6, 272.0], [61.7, 272.0], [61.8, 273.0], [61.9, 273.0], [62.0, 273.0], [62.1, 274.0], [62.2, 274.0], [62.3, 274.0], [62.4, 275.0], [62.5, 275.0], [62.6, 276.0], [62.7, 276.0], [62.8, 276.0], [62.9, 277.0], [63.0, 277.0], [63.1, 277.0], [63.2, 278.0], [63.3, 278.0], [63.4, 279.0], [63.5, 279.0], [63.6, 279.0], [63.7, 280.0], [63.8, 280.0], [63.9, 281.0], [64.0, 281.0], [64.1, 281.0], [64.2, 282.0], [64.3, 282.0], [64.4, 283.0], [64.5, 283.0], [64.6, 283.0], [64.7, 284.0], [64.8, 284.0], [64.9, 284.0], [65.0, 285.0], [65.1, 285.0], [65.2, 285.0], [65.3, 286.0], [65.4, 286.0], [65.5, 287.0], [65.6, 287.0], [65.7, 287.0], [65.8, 288.0], [65.9, 288.0], [66.0, 289.0], [66.1, 289.0], [66.2, 289.0], [66.3, 290.0], [66.4, 290.0], [66.5, 291.0], [66.6, 291.0], [66.7, 291.0], [66.8, 292.0], [66.9, 292.0], [67.0, 293.0], [67.1, 293.0], [67.2, 294.0], [67.3, 294.0], [67.4, 295.0], [67.5, 295.0], [67.6, 296.0], [67.7, 296.0], [67.8, 297.0], [67.9, 298.0], [68.0, 298.0], [68.1, 299.0], [68.2, 299.0], [68.3, 300.0], [68.4, 300.0], [68.5, 301.0], [68.6, 301.0], [68.7, 302.0], [68.8, 302.0], [68.9, 303.0], [69.0, 303.0], [69.1, 303.0], [69.2, 304.0], [69.3, 304.0], [69.4, 305.0], [69.5, 305.0], [69.6, 305.0], [69.7, 306.0], [69.8, 306.0], [69.9, 307.0], [70.0, 307.0], [70.1, 308.0], [70.2, 308.0], [70.3, 309.0], [70.4, 310.0], [70.5, 310.0], [70.6, 311.0], [70.7, 311.0], [70.8, 312.0], [70.9, 312.0], [71.0, 312.0], [71.1, 313.0], [71.2, 313.0], [71.3, 314.0], [71.4, 315.0], [71.5, 315.0], [71.6, 315.0], [71.7, 316.0], [71.8, 316.0], [71.9, 317.0], [72.0, 318.0], [72.1, 318.0], [72.2, 319.0], [72.3, 319.0], [72.4, 320.0], [72.5, 321.0], [72.6, 321.0], [72.7, 322.0], [72.8, 322.0], [72.9, 323.0], [73.0, 323.0], [73.1, 324.0], [73.2, 324.0], [73.3, 325.0], [73.4, 325.0], [73.5, 325.0], [73.6, 326.0], [73.7, 326.0], [73.8, 327.0], [73.9, 327.0], [74.0, 328.0], [74.1, 328.0], [74.2, 328.0], [74.3, 329.0], [74.4, 330.0], [74.5, 330.0], [74.6, 331.0], [74.7, 331.0], [74.8, 332.0], [74.9, 332.0], [75.0, 333.0], [75.1, 333.0], [75.2, 334.0], [75.3, 334.0], [75.4, 335.0], [75.5, 335.0], [75.6, 336.0], [75.7, 336.0], [75.8, 337.0], [75.9, 338.0], [76.0, 339.0], [76.1, 339.0], [76.2, 340.0], [76.3, 341.0], [76.4, 341.0], [76.5, 342.0], [76.6, 342.0], [76.7, 343.0], [76.8, 343.0], [76.9, 344.0], [77.0, 345.0], [77.1, 346.0], [77.2, 347.0], [77.3, 347.0], [77.4, 348.0], [77.5, 349.0], [77.6, 349.0], [77.7, 350.0], [77.8, 351.0], [77.9, 352.0], [78.0, 352.0], [78.1, 353.0], [78.2, 354.0], [78.3, 354.0], [78.4, 355.0], [78.5, 355.0], [78.6, 357.0], [78.7, 357.0], [78.8, 358.0], [78.9, 359.0], [79.0, 359.0], [79.1, 360.0], [79.2, 361.0], [79.3, 361.0], [79.4, 362.0], [79.5, 362.0], [79.6, 363.0], [79.7, 364.0], [79.8, 364.0], [79.9, 365.0], [80.0, 366.0], [80.1, 367.0], [80.2, 367.0], [80.3, 367.0], [80.4, 368.0], [80.5, 369.0], [80.6, 370.0], [80.7, 370.0], [80.8, 371.0], [80.9, 372.0], [81.0, 373.0], [81.1, 373.0], [81.2, 374.0], [81.3, 375.0], [81.4, 375.0], [81.5, 376.0], [81.6, 377.0], [81.7, 377.0], [81.8, 378.0], [81.9, 379.0], [82.0, 379.0], [82.1, 380.0], [82.2, 381.0], [82.3, 382.0], [82.4, 382.0], [82.5, 383.0], [82.6, 384.0], [82.7, 384.0], [82.8, 385.0], [82.9, 386.0], [83.0, 387.0], [83.1, 387.0], [83.2, 388.0], [83.3, 389.0], [83.4, 389.0], [83.5, 390.0], [83.6, 391.0], [83.7, 391.0], [83.8, 392.0], [83.9, 392.0], [84.0, 393.0], [84.1, 393.0], [84.2, 394.0], [84.3, 394.0], [84.4, 395.0], [84.5, 396.0], [84.6, 396.0], [84.7, 397.0], [84.8, 398.0], [84.9, 398.0], [85.0, 399.0], [85.1, 400.0], [85.2, 400.0], [85.3, 401.0], [85.4, 402.0], [85.5, 402.0], [85.6, 403.0], [85.7, 403.0], [85.8, 404.0], [85.9, 405.0], [86.0, 406.0], [86.1, 406.0], [86.2, 407.0], [86.3, 407.0], [86.4, 408.0], [86.5, 408.0], [86.6, 409.0], [86.7, 410.0], [86.8, 411.0], [86.9, 411.0], [87.0, 412.0], [87.1, 413.0], [87.2, 413.0], [87.3, 414.0], [87.4, 415.0], [87.5, 415.0], [87.6, 416.0], [87.7, 417.0], [87.8, 418.0], [87.9, 419.0], [88.0, 420.0], [88.1, 421.0], [88.2, 421.0], [88.3, 422.0], [88.4, 423.0], [88.5, 424.0], [88.6, 424.0], [88.7, 425.0], [88.8, 425.0], [88.9, 426.0], [89.0, 427.0], [89.1, 428.0], [89.2, 429.0], [89.3, 430.0], [89.4, 431.0], [89.5, 432.0], [89.6, 433.0], [89.7, 433.0], [89.8, 434.0], [89.9, 435.0], [90.0, 435.0], [90.1, 436.0], [90.2, 437.0], [90.3, 437.0], [90.4, 438.0], [90.5, 439.0], [90.6, 440.0], [90.7, 440.0], [90.8, 441.0], [90.9, 442.0], [91.0, 443.0], [91.1, 443.0], [91.2, 444.0], [91.3, 445.0], [91.4, 445.0], [91.5, 446.0], [91.6, 447.0], [91.7, 448.0], [91.8, 448.0], [91.9, 449.0], [92.0, 450.0], [92.1, 451.0], [92.2, 452.0], [92.3, 453.0], [92.4, 454.0], [92.5, 455.0], [92.6, 456.0], [92.7, 457.0], [92.8, 459.0], [92.9, 460.0], [93.0, 461.0], [93.1, 462.0], [93.2, 463.0], [93.3, 465.0], [93.4, 466.0], [93.5, 467.0], [93.6, 468.0], [93.7, 468.0], [93.8, 469.0], [93.9, 470.0], [94.0, 471.0], [94.1, 472.0], [94.2, 473.0], [94.3, 474.0], [94.4, 475.0], [94.5, 476.0], [94.6, 477.0], [94.7, 478.0], [94.8, 480.0], [94.9, 481.0], [95.0, 482.0], [95.1, 484.0], [95.2, 485.0], [95.3, 487.0], [95.4, 488.0], [95.5, 489.0], [95.6, 490.0], [95.7, 491.0], [95.8, 492.0], [95.9, 493.0], [96.0, 494.0], [96.1, 496.0], [96.2, 497.0], [96.3, 498.0], [96.4, 499.0], [96.5, 501.0], [96.6, 502.0], [96.7, 503.0], [96.8, 504.0], [96.9, 505.0], [97.0, 507.0], [97.1, 508.0], [97.2, 509.0], [97.3, 510.0], [97.4, 512.0], [97.5, 514.0], [97.6, 516.0], [97.7, 518.0], [97.8, 520.0], [97.9, 523.0], [98.0, 526.0], [98.1, 528.0], [98.2, 530.0], [98.3, 534.0], [98.4, 537.0], [98.5, 539.0], [98.6, 542.0], [98.7, 544.0], [98.8, 548.0], [98.9, 552.0], [99.0, 557.0], [99.1, 562.0], [99.2, 566.0], [99.3, 572.0], [99.4, 580.0], [99.5, 593.0], [99.6, 597.0], [99.7, 605.0], [99.8, 618.0], [99.9, 652.0], [100.0, 763.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 8214.0, "series": [{"data": [[0.0, 717.0], [600.0, 79.0], [300.0, 3612.0], [700.0, 1.0], [200.0, 8214.0], [400.0, 2438.0], [100.0, 5759.0], [500.0, 693.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 757.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 20756.0, "series": [{"data": [[0.0, 20756.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 757.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 47.21587888593545, "minX": 1.7968608E12, "maxY": 50.0, "series": [{"data": [[1.79686092E12, 48.826171874999986], [1.79686086E12, 50.0], [1.7968608E12, 47.21587888593545]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686092E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 75.58064516129029, "minX": 1.0, "maxY": 515.7777777777778, "series": [{"data": [[32.0, 222.4], [33.0, 210.9705882352941], [34.0, 178.02631578947367], [35.0, 234.59999999999997], [36.0, 273.73333333333335], [37.0, 222.13333333333333], [38.0, 238.73684210526315], [39.0, 196.84999999999994], [40.0, 194.73170731707316], [41.0, 213.55], [42.0, 455.1428571428571], [43.0, 515.7777777777778], [44.0, 319.1794871794872], [45.0, 230.87804878048783], [46.0, 245.85714285714283], [47.0, 253.86486486486484], [48.0, 280.2857142857143], [49.0, 431.7647058823529], [50.0, 271.30695313654655], [5.0, 243.0], [6.0, 242.0], [7.0, 419.0], [8.0, 326.2], [9.0, 146.36363636363637], [10.0, 223.33333333333337], [11.0, 75.58064516129029], [12.0, 90.78260869565217], [13.0, 115.48275862068967], [14.0, 110.12000000000003], [15.0, 105.57142857142857], [16.0, 132.33333333333334], [1.0, 296.0], [17.0, 108.83870967741936], [18.0, 112.96969696969695], [19.0, 104.97222222222224], [20.0, 123.0], [21.0, 141.0526315789473], [22.0, 130.48275862068962], [23.0, 151.8888888888889], [24.0, 130.58823529411765], [25.0, 171.68750000000003], [26.0, 174.0769230769231], [27.0, 203.86206896551724], [28.0, 182.56666666666666], [29.0, 221.7826086956522], [30.0, 234.74074074074073], [31.0, 203.4242424242425]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.824292288383816, 267.1322921024509]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 3037.866666666667, "minX": 1.7968608E12, "maxY": 54598.45, "series": [{"data": [[1.79686092E12, 4723.966666666666], [1.79686086E12, 54598.45], [1.7968608E12, 39917.13333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686092E12, 3037.866666666667], [1.79686086E12, 35113.46666666667], [1.7968608E12, 25670.566666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686092E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 234.92382812500009, "minX": 1.7968608E12, "maxY": 289.5743672714651, "series": [{"data": [[1.79686092E12, 234.92382812500009], [1.79686086E12, 253.51199729638498], [1.7968608E12, 289.5743672714651]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686092E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 234.91601562499991, "minX": 1.7968608E12, "maxY": 289.5521784352248, "series": [{"data": [[1.79686092E12, 234.91601562499991], [1.79686086E12, 253.5068435282186], [1.7968608E12, 289.5521784352248]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686092E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968608E12, "maxY": 1.0961516237143099, "series": [{"data": [[1.79686092E12, 0.0], [1.79686086E12, 0.5867691787766145], [1.7968608E12, 1.0961516237143099]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686092E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 41.0, "minX": 1.7968608E12, "maxY": 763.0, "series": [{"data": [[1.79686092E12, 413.0], [1.79686086E12, 672.0], [1.7968608E12, 763.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686092E12, 321.0], [1.79686086E12, 411.0], [1.7968608E12, 471.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686092E12, 406.0], [1.79686086E12, 510.0], [1.7968608E12, 596.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686092E12, 357.0], [1.79686086E12, 451.0], [1.7968608E12, 515.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686092E12, 107.0], [1.79686086E12, 46.0], [1.7968608E12, 41.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686092E12, 222.0], [1.79686086E12, 227.0], [1.7968608E12, 256.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686092E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 80.5, "minX": 1.0, "maxY": 572.0, "series": [{"data": [[90.0, 80.5], [91.0, 572.0], [103.0, 479.0], [101.0, 439.0], [105.0, 455.0], [107.0, 437.0], [108.0, 479.0], [110.0, 453.5], [112.0, 421.5], [117.0, 368.0], [118.0, 309.0], [122.0, 307.0], [126.0, 388.5], [127.0, 393.0], [132.0, 319.5], [128.0, 431.0], [129.0, 398.0], [134.0, 420.0], [135.0, 401.0], [131.0, 397.0], [139.0, 207.0], [140.0, 197.0], [141.0, 311.0], [143.0, 433.0], [137.0, 415.0], [150.0, 213.5], [147.0, 421.0], [151.0, 328.0], [156.0, 261.0], [157.0, 159.0], [152.0, 264.0], [158.0, 312.5], [153.0, 336.0], [155.0, 279.0], [160.0, 318.5], [161.0, 311.0], [165.0, 289.0], [162.0, 253.5], [163.0, 267.0], [166.0, 209.0], [164.0, 346.0], [175.0, 255.5], [172.0, 264.0], [171.0, 281.0], [174.0, 280.0], [173.0, 257.0], [177.0, 242.0], [180.0, 221.0], [183.0, 273.0], [182.0, 247.0], [188.0, 258.0], [185.0, 236.0], [184.0, 304.5], [186.0, 260.0], [189.0, 236.5], [191.0, 234.0], [199.0, 204.0], [197.0, 263.0], [192.0, 227.0], [206.0, 222.0], [203.0, 243.0], [200.0, 216.5], [209.0, 196.0], [215.0, 196.0], [208.0, 201.0], [211.0, 214.0], [213.0, 204.0], [222.0, 225.0], [221.0, 223.5], [219.0, 234.0], [217.0, 212.0], [220.0, 218.0], [228.0, 192.0], [226.0, 243.0], [227.0, 189.0], [235.0, 196.0], [239.0, 226.0], [237.0, 200.0], [238.0, 197.0], [234.0, 201.0], [245.0, 190.0], [243.0, 200.0], [255.0, 197.0], [249.0, 184.0], [1.0, 419.0], [258.0, 197.0], [262.0, 206.5], [261.0, 183.0], [273.0, 155.0], [285.0, 161.0], [277.0, 152.0], [317.0, 168.0], [319.0, 153.0], [321.0, 145.0], [371.0, 107.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 371.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 80.5, "minX": 1.0, "maxY": 572.0, "series": [{"data": [[90.0, 80.5], [91.0, 572.0], [103.0, 479.0], [101.0, 439.0], [105.0, 455.0], [107.0, 437.0], [108.0, 479.0], [110.0, 453.5], [112.0, 421.5], [117.0, 368.0], [118.0, 309.0], [122.0, 307.0], [126.0, 388.5], [127.0, 393.0], [132.0, 319.5], [128.0, 431.0], [129.0, 398.0], [134.0, 420.0], [135.0, 401.0], [131.0, 397.0], [139.0, 207.0], [140.0, 197.0], [141.0, 311.0], [143.0, 433.0], [137.0, 415.0], [150.0, 213.0], [147.0, 421.0], [151.0, 328.0], [156.0, 261.0], [157.0, 159.0], [152.0, 264.0], [158.0, 312.5], [153.0, 336.0], [155.0, 279.0], [160.0, 318.5], [161.0, 311.0], [165.0, 289.0], [162.0, 253.5], [163.0, 267.0], [166.0, 209.0], [164.0, 346.0], [175.0, 255.5], [172.0, 264.0], [171.0, 281.0], [174.0, 280.0], [173.0, 257.0], [177.0, 242.0], [180.0, 221.0], [183.0, 273.0], [182.0, 247.0], [188.0, 258.0], [185.0, 236.0], [184.0, 304.5], [186.0, 260.0], [189.0, 236.5], [191.0, 234.0], [199.0, 204.0], [197.0, 263.0], [192.0, 227.0], [206.0, 222.0], [203.0, 243.0], [200.0, 216.5], [209.0, 196.0], [215.0, 196.0], [208.0, 201.0], [211.0, 214.0], [213.0, 204.0], [222.0, 225.0], [221.0, 223.5], [219.0, 234.0], [217.0, 212.0], [220.0, 218.0], [228.0, 192.0], [226.0, 243.0], [227.0, 189.0], [235.0, 196.0], [239.0, 226.0], [237.0, 200.0], [238.0, 197.0], [234.0, 201.0], [245.0, 190.0], [243.0, 200.0], [255.0, 197.0], [249.0, 184.0], [1.0, 406.0], [258.0, 197.0], [262.0, 206.5], [261.0, 183.0], [273.0, 155.0], [285.0, 161.0], [277.0, 152.0], [317.0, 168.0], [319.0, 153.0], [321.0, 145.0], [371.0, 107.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 371.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 16.233333333333334, "minX": 1.7968608E12, "maxY": 197.26666666666668, "series": [{"data": [[1.79686092E12, 16.233333333333334], [1.79686086E12, 197.26666666666668], [1.7968608E12, 145.05]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686092E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 17.066666666666666, "minX": 1.7968608E12, "maxY": 197.26666666666668, "series": [{"data": [[1.79686092E12, 17.066666666666666], [1.79686086E12, 197.26666666666668], [1.7968608E12, 144.21666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686092E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 17.066666666666666, "minX": 1.7968608E12, "maxY": 197.26666666666668, "series": [{"data": [[1.79686092E12, 17.066666666666666], [1.79686086E12, 197.26666666666668], [1.7968608E12, 144.21666666666667]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686092E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 17.066666666666666, "minX": 1.7968608E12, "maxY": 197.26666666666668, "series": [{"data": [[1.79686092E12, 17.066666666666666], [1.79686086E12, 197.26666666666668], [1.7968608E12, 144.21666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686092E12, "title": "Total Transactions Per Second"}},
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

