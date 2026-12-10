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
        data: {"result": {"minY": 29.0, "minX": 0.0, "maxY": 970.0, "series": [{"data": [[0.0, 29.0], [0.1, 47.0], [0.2, 54.0], [0.3, 57.0], [0.4, 59.0], [0.5, 60.0], [0.6, 61.0], [0.7, 63.0], [0.8, 64.0], [0.9, 66.0], [1.0, 68.0], [1.1, 70.0], [1.2, 71.0], [1.3, 73.0], [1.4, 76.0], [1.5, 77.0], [1.6, 80.0], [1.7, 82.0], [1.8, 84.0], [1.9, 87.0], [2.0, 89.0], [2.1, 90.0], [2.2, 92.0], [2.3, 95.0], [2.4, 98.0], [2.5, 101.0], [2.6, 103.0], [2.7, 106.0], [2.8, 109.0], [2.9, 111.0], [3.0, 112.0], [3.1, 113.0], [3.2, 115.0], [3.3, 116.0], [3.4, 117.0], [3.5, 119.0], [3.6, 119.0], [3.7, 120.0], [3.8, 122.0], [3.9, 122.0], [4.0, 123.0], [4.1, 124.0], [4.2, 125.0], [4.3, 126.0], [4.4, 127.0], [4.5, 127.0], [4.6, 128.0], [4.7, 128.0], [4.8, 129.0], [4.9, 130.0], [5.0, 131.0], [5.1, 132.0], [5.2, 133.0], [5.3, 134.0], [5.4, 135.0], [5.5, 136.0], [5.6, 137.0], [5.7, 138.0], [5.8, 138.0], [5.9, 139.0], [6.0, 140.0], [6.1, 141.0], [6.2, 141.0], [6.3, 142.0], [6.4, 143.0], [6.5, 144.0], [6.6, 145.0], [6.7, 145.0], [6.8, 146.0], [6.9, 147.0], [7.0, 147.0], [7.1, 148.0], [7.2, 148.0], [7.3, 149.0], [7.4, 149.0], [7.5, 150.0], [7.6, 151.0], [7.7, 151.0], [7.8, 152.0], [7.9, 152.0], [8.0, 153.0], [8.1, 153.0], [8.2, 154.0], [8.3, 154.0], [8.4, 155.0], [8.5, 155.0], [8.6, 156.0], [8.7, 156.0], [8.8, 157.0], [8.9, 157.0], [9.0, 158.0], [9.1, 158.0], [9.2, 159.0], [9.3, 159.0], [9.4, 160.0], [9.5, 160.0], [9.6, 160.0], [9.7, 161.0], [9.8, 161.0], [9.9, 161.0], [10.0, 162.0], [10.1, 162.0], [10.2, 162.0], [10.3, 163.0], [10.4, 163.0], [10.5, 164.0], [10.6, 164.0], [10.7, 165.0], [10.8, 165.0], [10.9, 165.0], [11.0, 166.0], [11.1, 166.0], [11.2, 166.0], [11.3, 167.0], [11.4, 167.0], [11.5, 167.0], [11.6, 168.0], [11.7, 168.0], [11.8, 169.0], [11.9, 169.0], [12.0, 169.0], [12.1, 170.0], [12.2, 170.0], [12.3, 170.0], [12.4, 170.0], [12.5, 171.0], [12.6, 171.0], [12.7, 171.0], [12.8, 171.0], [12.9, 172.0], [13.0, 172.0], [13.1, 172.0], [13.2, 173.0], [13.3, 173.0], [13.4, 173.0], [13.5, 173.0], [13.6, 174.0], [13.7, 174.0], [13.8, 174.0], [13.9, 174.0], [14.0, 175.0], [14.1, 175.0], [14.2, 175.0], [14.3, 175.0], [14.4, 175.0], [14.5, 176.0], [14.6, 176.0], [14.7, 176.0], [14.8, 176.0], [14.9, 177.0], [15.0, 177.0], [15.1, 177.0], [15.2, 177.0], [15.3, 177.0], [15.4, 178.0], [15.5, 178.0], [15.6, 178.0], [15.7, 178.0], [15.8, 178.0], [15.9, 179.0], [16.0, 179.0], [16.1, 179.0], [16.2, 180.0], [16.3, 180.0], [16.4, 180.0], [16.5, 180.0], [16.6, 181.0], [16.7, 181.0], [16.8, 181.0], [16.9, 181.0], [17.0, 182.0], [17.1, 182.0], [17.2, 182.0], [17.3, 182.0], [17.4, 183.0], [17.5, 183.0], [17.6, 183.0], [17.7, 184.0], [17.8, 184.0], [17.9, 184.0], [18.0, 184.0], [18.1, 185.0], [18.2, 185.0], [18.3, 185.0], [18.4, 185.0], [18.5, 186.0], [18.6, 186.0], [18.7, 186.0], [18.8, 186.0], [18.9, 186.0], [19.0, 187.0], [19.1, 187.0], [19.2, 187.0], [19.3, 187.0], [19.4, 188.0], [19.5, 188.0], [19.6, 188.0], [19.7, 188.0], [19.8, 189.0], [19.9, 189.0], [20.0, 189.0], [20.1, 189.0], [20.2, 190.0], [20.3, 190.0], [20.4, 190.0], [20.5, 190.0], [20.6, 191.0], [20.7, 191.0], [20.8, 191.0], [20.9, 191.0], [21.0, 191.0], [21.1, 192.0], [21.2, 192.0], [21.3, 192.0], [21.4, 192.0], [21.5, 193.0], [21.6, 193.0], [21.7, 193.0], [21.8, 193.0], [21.9, 193.0], [22.0, 194.0], [22.1, 194.0], [22.2, 194.0], [22.3, 194.0], [22.4, 195.0], [22.5, 195.0], [22.6, 195.0], [22.7, 195.0], [22.8, 196.0], [22.9, 196.0], [23.0, 196.0], [23.1, 196.0], [23.2, 197.0], [23.3, 197.0], [23.4, 197.0], [23.5, 197.0], [23.6, 197.0], [23.7, 198.0], [23.8, 198.0], [23.9, 198.0], [24.0, 198.0], [24.1, 199.0], [24.2, 199.0], [24.3, 199.0], [24.4, 199.0], [24.5, 199.0], [24.6, 200.0], [24.7, 200.0], [24.8, 200.0], [24.9, 200.0], [25.0, 201.0], [25.1, 201.0], [25.2, 201.0], [25.3, 201.0], [25.4, 201.0], [25.5, 202.0], [25.6, 202.0], [25.7, 202.0], [25.8, 202.0], [25.9, 203.0], [26.0, 203.0], [26.1, 203.0], [26.2, 203.0], [26.3, 203.0], [26.4, 204.0], [26.5, 204.0], [26.6, 204.0], [26.7, 204.0], [26.8, 204.0], [26.9, 205.0], [27.0, 205.0], [27.1, 205.0], [27.2, 205.0], [27.3, 205.0], [27.4, 205.0], [27.5, 206.0], [27.6, 206.0], [27.7, 206.0], [27.8, 206.0], [27.9, 206.0], [28.0, 207.0], [28.1, 207.0], [28.2, 207.0], [28.3, 207.0], [28.4, 207.0], [28.5, 208.0], [28.6, 208.0], [28.7, 208.0], [28.8, 208.0], [28.9, 209.0], [29.0, 209.0], [29.1, 209.0], [29.2, 209.0], [29.3, 209.0], [29.4, 210.0], [29.5, 210.0], [29.6, 210.0], [29.7, 210.0], [29.8, 210.0], [29.9, 210.0], [30.0, 211.0], [30.1, 211.0], [30.2, 211.0], [30.3, 211.0], [30.4, 211.0], [30.5, 212.0], [30.6, 212.0], [30.7, 212.0], [30.8, 212.0], [30.9, 212.0], [31.0, 212.0], [31.1, 213.0], [31.2, 213.0], [31.3, 213.0], [31.4, 213.0], [31.5, 213.0], [31.6, 214.0], [31.7, 214.0], [31.8, 214.0], [31.9, 214.0], [32.0, 214.0], [32.1, 215.0], [32.2, 215.0], [32.3, 215.0], [32.4, 215.0], [32.5, 215.0], [32.6, 215.0], [32.7, 216.0], [32.8, 216.0], [32.9, 216.0], [33.0, 216.0], [33.1, 216.0], [33.2, 217.0], [33.3, 217.0], [33.4, 217.0], [33.5, 217.0], [33.6, 217.0], [33.7, 218.0], [33.8, 218.0], [33.9, 218.0], [34.0, 218.0], [34.1, 218.0], [34.2, 219.0], [34.3, 219.0], [34.4, 219.0], [34.5, 219.0], [34.6, 219.0], [34.7, 220.0], [34.8, 220.0], [34.9, 220.0], [35.0, 220.0], [35.1, 220.0], [35.2, 221.0], [35.3, 221.0], [35.4, 221.0], [35.5, 221.0], [35.6, 221.0], [35.7, 222.0], [35.8, 222.0], [35.9, 222.0], [36.0, 222.0], [36.1, 222.0], [36.2, 222.0], [36.3, 223.0], [36.4, 223.0], [36.5, 223.0], [36.6, 223.0], [36.7, 223.0], [36.8, 224.0], [36.9, 224.0], [37.0, 224.0], [37.1, 224.0], [37.2, 224.0], [37.3, 225.0], [37.4, 225.0], [37.5, 225.0], [37.6, 225.0], [37.7, 226.0], [37.8, 226.0], [37.9, 226.0], [38.0, 226.0], [38.1, 226.0], [38.2, 227.0], [38.3, 227.0], [38.4, 227.0], [38.5, 227.0], [38.6, 227.0], [38.7, 228.0], [38.8, 228.0], [38.9, 228.0], [39.0, 228.0], [39.1, 229.0], [39.2, 229.0], [39.3, 229.0], [39.4, 229.0], [39.5, 229.0], [39.6, 230.0], [39.7, 230.0], [39.8, 230.0], [39.9, 230.0], [40.0, 231.0], [40.1, 231.0], [40.2, 231.0], [40.3, 231.0], [40.4, 231.0], [40.5, 232.0], [40.6, 232.0], [40.7, 232.0], [40.8, 232.0], [40.9, 232.0], [41.0, 233.0], [41.1, 233.0], [41.2, 233.0], [41.3, 233.0], [41.4, 233.0], [41.5, 233.0], [41.6, 234.0], [41.7, 234.0], [41.8, 234.0], [41.9, 234.0], [42.0, 234.0], [42.1, 234.0], [42.2, 235.0], [42.3, 235.0], [42.4, 235.0], [42.5, 235.0], [42.6, 235.0], [42.7, 236.0], [42.8, 236.0], [42.9, 236.0], [43.0, 236.0], [43.1, 236.0], [43.2, 236.0], [43.3, 237.0], [43.4, 237.0], [43.5, 237.0], [43.6, 237.0], [43.7, 237.0], [43.8, 238.0], [43.9, 238.0], [44.0, 238.0], [44.1, 238.0], [44.2, 238.0], [44.3, 238.0], [44.4, 239.0], [44.5, 239.0], [44.6, 239.0], [44.7, 239.0], [44.8, 239.0], [44.9, 239.0], [45.0, 240.0], [45.1, 240.0], [45.2, 240.0], [45.3, 240.0], [45.4, 240.0], [45.5, 240.0], [45.6, 241.0], [45.7, 241.0], [45.8, 241.0], [45.9, 241.0], [46.0, 241.0], [46.1, 242.0], [46.2, 242.0], [46.3, 242.0], [46.4, 242.0], [46.5, 242.0], [46.6, 243.0], [46.7, 243.0], [46.8, 243.0], [46.9, 243.0], [47.0, 243.0], [47.1, 243.0], [47.2, 244.0], [47.3, 244.0], [47.4, 244.0], [47.5, 244.0], [47.6, 244.0], [47.7, 245.0], [47.8, 245.0], [47.9, 245.0], [48.0, 245.0], [48.1, 245.0], [48.2, 246.0], [48.3, 246.0], [48.4, 246.0], [48.5, 246.0], [48.6, 246.0], [48.7, 247.0], [48.8, 247.0], [48.9, 247.0], [49.0, 247.0], [49.1, 247.0], [49.2, 248.0], [49.3, 248.0], [49.4, 248.0], [49.5, 248.0], [49.6, 248.0], [49.7, 249.0], [49.8, 249.0], [49.9, 249.0], [50.0, 249.0], [50.1, 249.0], [50.2, 250.0], [50.3, 250.0], [50.4, 250.0], [50.5, 250.0], [50.6, 250.0], [50.7, 250.0], [50.8, 250.0], [50.9, 251.0], [51.0, 251.0], [51.1, 251.0], [51.2, 251.0], [51.3, 251.0], [51.4, 251.0], [51.5, 252.0], [51.6, 252.0], [51.7, 252.0], [51.8, 252.0], [51.9, 252.0], [52.0, 253.0], [52.1, 253.0], [52.2, 253.0], [52.3, 253.0], [52.4, 253.0], [52.5, 254.0], [52.6, 254.0], [52.7, 254.0], [52.8, 254.0], [52.9, 254.0], [53.0, 254.0], [53.1, 255.0], [53.2, 255.0], [53.3, 255.0], [53.4, 255.0], [53.5, 255.0], [53.6, 256.0], [53.7, 256.0], [53.8, 256.0], [53.9, 256.0], [54.0, 256.0], [54.1, 257.0], [54.2, 257.0], [54.3, 257.0], [54.4, 257.0], [54.5, 258.0], [54.6, 258.0], [54.7, 258.0], [54.8, 258.0], [54.9, 259.0], [55.0, 259.0], [55.1, 259.0], [55.2, 259.0], [55.3, 259.0], [55.4, 259.0], [55.5, 260.0], [55.6, 260.0], [55.7, 260.0], [55.8, 260.0], [55.9, 260.0], [56.0, 261.0], [56.1, 261.0], [56.2, 261.0], [56.3, 261.0], [56.4, 261.0], [56.5, 262.0], [56.6, 262.0], [56.7, 262.0], [56.8, 262.0], [56.9, 262.0], [57.0, 262.0], [57.1, 263.0], [57.2, 263.0], [57.3, 263.0], [57.4, 263.0], [57.5, 263.0], [57.6, 264.0], [57.7, 264.0], [57.8, 264.0], [57.9, 264.0], [58.0, 264.0], [58.1, 264.0], [58.2, 265.0], [58.3, 265.0], [58.4, 265.0], [58.5, 265.0], [58.6, 265.0], [58.7, 266.0], [58.8, 266.0], [58.9, 266.0], [59.0, 266.0], [59.1, 266.0], [59.2, 266.0], [59.3, 267.0], [59.4, 267.0], [59.5, 267.0], [59.6, 267.0], [59.7, 268.0], [59.8, 268.0], [59.9, 268.0], [60.0, 268.0], [60.1, 268.0], [60.2, 268.0], [60.3, 269.0], [60.4, 269.0], [60.5, 269.0], [60.6, 269.0], [60.7, 270.0], [60.8, 270.0], [60.9, 270.0], [61.0, 270.0], [61.1, 271.0], [61.2, 271.0], [61.3, 271.0], [61.4, 271.0], [61.5, 272.0], [61.6, 272.0], [61.7, 272.0], [61.8, 272.0], [61.9, 273.0], [62.0, 273.0], [62.1, 273.0], [62.2, 273.0], [62.3, 274.0], [62.4, 274.0], [62.5, 274.0], [62.6, 274.0], [62.7, 274.0], [62.8, 275.0], [62.9, 275.0], [63.0, 275.0], [63.1, 275.0], [63.2, 275.0], [63.3, 276.0], [63.4, 276.0], [63.5, 276.0], [63.6, 276.0], [63.7, 277.0], [63.8, 277.0], [63.9, 277.0], [64.0, 277.0], [64.1, 278.0], [64.2, 278.0], [64.3, 278.0], [64.4, 278.0], [64.5, 279.0], [64.6, 279.0], [64.7, 279.0], [64.8, 280.0], [64.9, 280.0], [65.0, 280.0], [65.1, 280.0], [65.2, 281.0], [65.3, 281.0], [65.4, 281.0], [65.5, 282.0], [65.6, 282.0], [65.7, 282.0], [65.8, 283.0], [65.9, 283.0], [66.0, 283.0], [66.1, 284.0], [66.2, 284.0], [66.3, 285.0], [66.4, 285.0], [66.5, 285.0], [66.6, 286.0], [66.7, 286.0], [66.8, 286.0], [66.9, 286.0], [67.0, 287.0], [67.1, 287.0], [67.2, 288.0], [67.3, 288.0], [67.4, 288.0], [67.5, 289.0], [67.6, 290.0], [67.7, 290.0], [67.8, 290.0], [67.9, 291.0], [68.0, 291.0], [68.1, 292.0], [68.2, 292.0], [68.3, 293.0], [68.4, 293.0], [68.5, 293.0], [68.6, 294.0], [68.7, 294.0], [68.8, 295.0], [68.9, 295.0], [69.0, 295.0], [69.1, 296.0], [69.2, 296.0], [69.3, 297.0], [69.4, 297.0], [69.5, 298.0], [69.6, 298.0], [69.7, 299.0], [69.8, 299.0], [69.9, 300.0], [70.0, 301.0], [70.1, 301.0], [70.2, 302.0], [70.3, 302.0], [70.4, 302.0], [70.5, 303.0], [70.6, 303.0], [70.7, 304.0], [70.8, 305.0], [70.9, 305.0], [71.0, 306.0], [71.1, 306.0], [71.2, 307.0], [71.3, 308.0], [71.4, 308.0], [71.5, 309.0], [71.6, 310.0], [71.7, 310.0], [71.8, 311.0], [71.9, 312.0], [72.0, 312.0], [72.1, 313.0], [72.2, 314.0], [72.3, 315.0], [72.4, 316.0], [72.5, 317.0], [72.6, 317.0], [72.7, 318.0], [72.8, 318.0], [72.9, 319.0], [73.0, 320.0], [73.1, 320.0], [73.2, 321.0], [73.3, 322.0], [73.4, 323.0], [73.5, 324.0], [73.6, 325.0], [73.7, 325.0], [73.8, 326.0], [73.9, 327.0], [74.0, 328.0], [74.1, 329.0], [74.2, 330.0], [74.3, 331.0], [74.4, 331.0], [74.5, 332.0], [74.6, 333.0], [74.7, 334.0], [74.8, 334.0], [74.9, 335.0], [75.0, 336.0], [75.1, 336.0], [75.2, 337.0], [75.3, 338.0], [75.4, 339.0], [75.5, 340.0], [75.6, 340.0], [75.7, 341.0], [75.8, 341.0], [75.9, 342.0], [76.0, 343.0], [76.1, 343.0], [76.2, 344.0], [76.3, 345.0], [76.4, 345.0], [76.5, 347.0], [76.6, 347.0], [76.7, 348.0], [76.8, 349.0], [76.9, 349.0], [77.0, 350.0], [77.1, 351.0], [77.2, 351.0], [77.3, 352.0], [77.4, 353.0], [77.5, 354.0], [77.6, 355.0], [77.7, 355.0], [77.8, 356.0], [77.9, 357.0], [78.0, 358.0], [78.1, 358.0], [78.2, 359.0], [78.3, 360.0], [78.4, 361.0], [78.5, 361.0], [78.6, 363.0], [78.7, 363.0], [78.8, 364.0], [78.9, 366.0], [79.0, 367.0], [79.1, 368.0], [79.2, 369.0], [79.3, 370.0], [79.4, 370.0], [79.5, 371.0], [79.6, 372.0], [79.7, 373.0], [79.8, 374.0], [79.9, 374.0], [80.0, 375.0], [80.1, 376.0], [80.2, 377.0], [80.3, 378.0], [80.4, 378.0], [80.5, 379.0], [80.6, 379.0], [80.7, 380.0], [80.8, 381.0], [80.9, 381.0], [81.0, 382.0], [81.1, 383.0], [81.2, 384.0], [81.3, 385.0], [81.4, 386.0], [81.5, 386.0], [81.6, 387.0], [81.7, 388.0], [81.8, 389.0], [81.9, 390.0], [82.0, 390.0], [82.1, 391.0], [82.2, 392.0], [82.3, 392.0], [82.4, 393.0], [82.5, 394.0], [82.6, 395.0], [82.7, 395.0], [82.8, 396.0], [82.9, 396.0], [83.0, 397.0], [83.1, 398.0], [83.2, 398.0], [83.3, 399.0], [83.4, 399.0], [83.5, 400.0], [83.6, 401.0], [83.7, 401.0], [83.8, 402.0], [83.9, 403.0], [84.0, 404.0], [84.1, 404.0], [84.2, 405.0], [84.3, 406.0], [84.4, 407.0], [84.5, 408.0], [84.6, 409.0], [84.7, 410.0], [84.8, 412.0], [84.9, 413.0], [85.0, 414.0], [85.1, 415.0], [85.2, 416.0], [85.3, 417.0], [85.4, 418.0], [85.5, 420.0], [85.6, 421.0], [85.7, 421.0], [85.8, 422.0], [85.9, 424.0], [86.0, 425.0], [86.1, 425.0], [86.2, 426.0], [86.3, 428.0], [86.4, 430.0], [86.5, 431.0], [86.6, 432.0], [86.7, 433.0], [86.8, 435.0], [86.9, 436.0], [87.0, 437.0], [87.1, 439.0], [87.2, 439.0], [87.3, 440.0], [87.4, 441.0], [87.5, 442.0], [87.6, 443.0], [87.7, 443.0], [87.8, 444.0], [87.9, 445.0], [88.0, 446.0], [88.1, 447.0], [88.2, 448.0], [88.3, 449.0], [88.4, 449.0], [88.5, 451.0], [88.6, 452.0], [88.7, 453.0], [88.8, 454.0], [88.9, 455.0], [89.0, 456.0], [89.1, 457.0], [89.2, 458.0], [89.3, 459.0], [89.4, 461.0], [89.5, 462.0], [89.6, 464.0], [89.7, 465.0], [89.8, 466.0], [89.9, 467.0], [90.0, 469.0], [90.1, 470.0], [90.2, 472.0], [90.3, 474.0], [90.4, 476.0], [90.5, 477.0], [90.6, 479.0], [90.7, 481.0], [90.8, 482.0], [90.9, 484.0], [91.0, 486.0], [91.1, 487.0], [91.2, 489.0], [91.3, 490.0], [91.4, 493.0], [91.5, 494.0], [91.6, 496.0], [91.7, 498.0], [91.8, 500.0], [91.9, 502.0], [92.0, 503.0], [92.1, 505.0], [92.2, 506.0], [92.3, 508.0], [92.4, 510.0], [92.5, 511.0], [92.6, 512.0], [92.7, 514.0], [92.8, 514.0], [92.9, 516.0], [93.0, 518.0], [93.1, 519.0], [93.2, 521.0], [93.3, 522.0], [93.4, 523.0], [93.5, 524.0], [93.6, 526.0], [93.7, 528.0], [93.8, 529.0], [93.9, 531.0], [94.0, 532.0], [94.1, 533.0], [94.2, 534.0], [94.3, 535.0], [94.4, 537.0], [94.5, 538.0], [94.6, 539.0], [94.7, 541.0], [94.8, 543.0], [94.9, 545.0], [95.0, 547.0], [95.1, 549.0], [95.2, 551.0], [95.3, 552.0], [95.4, 554.0], [95.5, 556.0], [95.6, 557.0], [95.7, 558.0], [95.8, 560.0], [95.9, 561.0], [96.0, 563.0], [96.1, 564.0], [96.2, 566.0], [96.3, 567.0], [96.4, 569.0], [96.5, 571.0], [96.6, 572.0], [96.7, 573.0], [96.8, 575.0], [96.9, 577.0], [97.0, 579.0], [97.1, 581.0], [97.2, 583.0], [97.3, 585.0], [97.4, 587.0], [97.5, 589.0], [97.6, 592.0], [97.7, 593.0], [97.8, 595.0], [97.9, 597.0], [98.0, 598.0], [98.1, 600.0], [98.2, 601.0], [98.3, 603.0], [98.4, 604.0], [98.5, 606.0], [98.6, 608.0], [98.7, 616.0], [98.8, 620.0], [98.9, 624.0], [99.0, 630.0], [99.1, 634.0], [99.2, 642.0], [99.3, 648.0], [99.4, 651.0], [99.5, 655.0], [99.6, 659.0], [99.7, 662.0], [99.8, 667.0], [99.9, 678.0], [100.0, 970.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 9263.0, "series": [{"data": [[0.0, 504.0], [600.0, 387.0], [300.0, 2785.0], [700.0, 1.0], [400.0, 1708.0], [200.0, 9263.0], [100.0, 4529.0], [800.0, 2.0], [900.0, 1.0], [500.0, 1296.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1677.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 18799.0, "series": [{"data": [[0.0, 18799.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1677.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.34739824064409, "minX": 1.7968596E12, "maxY": 50.0, "series": [{"data": [[1.7968596E12, 46.34739824064409], [1.79685966E12, 50.0], [1.79685972E12, 49.58418891170432]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685972E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 60.99999999999999, "minX": 1.0, "maxY": 394.82142857142856, "series": [{"data": [[32.0, 161.48648648648646], [33.0, 175.96551724137925], [34.0, 257.42105263157896], [35.0, 321.1724137931034], [36.0, 251.16666666666663], [37.0, 249.37037037037038], [38.0, 265.1818181818182], [39.0, 218.47222222222223], [40.0, 260.2608695652174], [41.0, 306.4117647058824], [42.0, 394.82142857142856], [43.0, 328.67741935483866], [44.0, 263.3125], [45.0, 283.9333333333333], [46.0, 294.8709677419355], [47.0, 349.45000000000005], [48.0, 341.46511627906983], [49.0, 239.36], [3.0, 215.5], [50.0, 285.7299584631371], [5.0, 210.0], [7.0, 353.8888888888889], [8.0, 97.72727272727272], [9.0, 60.99999999999999], [10.0, 85.48387096774194], [11.0, 82.99999999999999], [12.0, 77.67741935483869], [13.0, 76.875], [14.0, 133.42105263157896], [15.0, 154.13636363636365], [16.0, 123.14814814814814], [1.0, 210.0], [17.0, 111.21875000000001], [18.0, 177.35294117647058], [19.0, 147.0], [20.0, 116.88888888888889], [21.0, 239.80952380952382], [22.0, 153.42499999999998], [23.0, 107.37837837837837], [24.0, 141.764705882353], [25.0, 184.8846153846154], [26.0, 150.7222222222222], [27.0, 196.1818181818182], [28.0, 237.03846153846155], [29.0, 169.3611111111111], [30.0, 172.33333333333331], [31.0, 156.3333333333333]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.744237155694094, 280.5420003907006]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 8668.6, "minX": 1.7968596E12, "maxY": 50038.78333333333, "series": [{"data": [[1.7968596E12, 30938.466666666667], [1.79685966E12, 50038.78333333333], [1.79685972E12, 13479.15]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968596E12, 19897.433333333334], [1.79685966E12, 32179.433333333334], [1.79685972E12, 8668.6]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685972E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 201.41854893908268, "minX": 1.7968596E12, "maxY": 321.4446101088395, "series": [{"data": [[1.7968596E12, 321.4446101088395], [1.79685966E12, 276.5653175993358], [1.79685972E12, 201.41854893908268]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685972E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 201.41238877481177, "minX": 1.7968596E12, "maxY": 321.42164902340886, "series": [{"data": [[1.7968596E12, 321.42164902340886], [1.79685966E12, 276.5585876279145], [1.79685972E12, 201.41238877481177]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685972E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968596E12, "maxY": 1.3594751751901, "series": [{"data": [[1.7968596E12, 1.3594751751901], [1.79685966E12, 0.7250852770351208], [1.79685972E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685972E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 29.0, "minX": 1.7968596E12, "maxY": 970.0, "series": [{"data": [[1.7968596E12, 970.0], [1.79685966E12, 635.0], [1.79685972E12, 368.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968596E12, 517.0], [1.79685966E12, 474.0], [1.79685972E12, 252.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968596E12, 661.0], [1.79685966E12, 593.0], [1.79685972E12, 323.53999999999996]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968596E12, 598.0], [1.79685966E12, 537.0], [1.79685972E12, 276.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968596E12, 29.0], [1.79685966E12, 52.0], [1.79685972E12, 116.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968596E12, 280.0], [1.79685966E12, 242.0], [1.79685972E12, 196.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685972E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 139.0, "minX": 7.0, "maxY": 644.0, "series": [{"data": [[7.0, 476.0], [78.0, 644.0], [79.0, 604.0], [84.0, 583.0], [89.0, 559.0], [90.0, 524.5], [95.0, 552.0], [96.0, 533.5], [99.0, 493.0], [97.0, 512.0], [100.0, 631.0], [101.0, 502.0], [107.0, 428.0], [110.0, 460.0], [109.0, 506.0], [112.0, 408.5], [116.0, 269.0], [119.0, 316.0], [123.0, 199.5], [122.0, 529.5], [124.0, 245.5], [125.0, 143.0], [127.0, 249.0], [130.0, 266.0], [132.0, 355.0], [131.0, 264.0], [133.0, 342.0], [129.0, 381.0], [139.0, 279.0], [141.0, 338.0], [143.0, 242.0], [138.0, 460.5], [148.0, 308.0], [146.0, 342.5], [150.0, 292.5], [151.0, 286.0], [145.0, 261.5], [153.0, 139.0], [158.0, 279.5], [157.0, 278.0], [156.0, 249.0], [154.0, 270.0], [152.0, 338.0], [155.0, 309.0], [166.0, 267.0], [164.0, 328.5], [165.0, 277.0], [160.0, 280.0], [175.0, 161.0], [171.0, 281.0], [169.0, 272.0], [168.0, 277.5], [173.0, 262.0], [174.0, 249.0], [170.0, 270.0], [178.0, 265.5], [179.0, 270.0], [180.0, 254.0], [181.0, 218.0], [184.0, 273.0], [186.0, 220.5], [193.0, 270.0], [197.0, 233.0], [194.0, 239.0], [195.0, 192.0], [201.0, 243.5], [203.0, 217.0], [211.0, 234.0], [213.0, 223.0], [210.0, 215.0], [215.0, 185.0], [214.0, 209.0], [216.0, 213.0], [219.0, 198.0], [217.0, 209.0], [225.0, 193.0], [228.0, 210.0], [234.0, 202.0], [235.0, 195.5], [239.0, 209.0], [233.0, 199.0], [242.0, 199.0], [245.0, 198.0], [249.0, 199.0], [248.0, 190.0], [250.0, 192.0], [260.0, 145.0], [256.0, 205.0], [261.0, 188.0], [262.0, 192.0], [274.0, 172.0], [275.0, 168.0], [278.0, 174.5], [287.0, 203.0], [273.0, 190.0], [294.0, 188.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 294.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 139.0, "minX": 7.0, "maxY": 644.0, "series": [{"data": [[7.0, 476.0], [78.0, 644.0], [79.0, 604.0], [84.0, 583.0], [89.0, 559.0], [90.0, 524.5], [95.0, 552.0], [96.0, 533.5], [99.0, 493.0], [97.0, 512.0], [100.0, 631.0], [101.0, 502.0], [107.0, 428.0], [110.0, 460.0], [109.0, 506.0], [112.0, 408.5], [116.0, 269.0], [119.0, 316.0], [123.0, 199.5], [122.0, 529.5], [124.0, 245.5], [125.0, 143.0], [127.0, 249.0], [130.0, 266.0], [132.0, 355.0], [131.0, 264.0], [133.0, 342.0], [129.0, 381.0], [139.0, 279.0], [141.0, 338.0], [143.0, 242.0], [138.0, 460.5], [148.0, 308.0], [146.0, 342.0], [150.0, 292.5], [151.0, 286.0], [145.0, 261.5], [153.0, 139.0], [158.0, 279.5], [157.0, 278.0], [156.0, 249.0], [154.0, 270.0], [152.0, 338.0], [155.0, 309.0], [166.0, 267.0], [164.0, 328.5], [165.0, 277.0], [160.0, 280.0], [175.0, 161.0], [171.0, 281.0], [169.0, 272.0], [168.0, 277.0], [173.0, 262.0], [174.0, 249.0], [170.0, 270.0], [178.0, 265.5], [179.0, 270.0], [180.0, 254.0], [181.0, 218.0], [184.0, 273.0], [186.0, 220.5], [193.0, 270.0], [197.0, 233.0], [194.0, 239.0], [195.0, 192.0], [201.0, 243.5], [203.0, 217.0], [211.0, 234.0], [213.0, 223.0], [210.0, 215.0], [215.0, 185.0], [214.0, 209.0], [216.0, 213.0], [219.0, 198.0], [217.0, 209.0], [225.0, 193.0], [228.0, 210.0], [234.0, 202.0], [235.0, 195.5], [239.0, 209.0], [233.0, 199.0], [242.0, 199.0], [245.0, 198.0], [249.0, 199.0], [248.0, 190.0], [250.0, 192.0], [260.0, 145.0], [256.0, 205.0], [261.0, 188.0], [262.0, 192.0], [274.0, 172.0], [275.0, 168.0], [278.0, 174.5], [287.0, 203.0], [273.0, 190.0], [294.0, 188.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 294.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 47.88333333333333, "minX": 1.7968596E12, "maxY": 180.76666666666668, "series": [{"data": [[1.7968596E12, 112.61666666666666], [1.79685966E12, 180.76666666666668], [1.79685972E12, 47.88333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685972E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 48.7, "minX": 1.7968596E12, "maxY": 180.78333333333333, "series": [{"data": [[1.7968596E12, 111.78333333333333], [1.79685966E12, 180.78333333333333], [1.79685972E12, 48.7]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685972E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 48.7, "minX": 1.7968596E12, "maxY": 180.78333333333333, "series": [{"data": [[1.7968596E12, 111.78333333333333], [1.79685966E12, 180.78333333333333], [1.79685972E12, 48.7]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685972E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 48.7, "minX": 1.7968596E12, "maxY": 180.78333333333333, "series": [{"data": [[1.7968596E12, 111.78333333333333], [1.79685966E12, 180.78333333333333], [1.79685972E12, 48.7]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685972E12, "title": "Total Transactions Per Second"}},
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

