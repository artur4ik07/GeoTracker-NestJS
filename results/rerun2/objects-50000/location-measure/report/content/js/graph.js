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
        data: {"result": {"minY": 20.0, "minX": 0.0, "maxY": 936.0, "series": [{"data": [[0.0, 20.0], [0.1, 36.0], [0.2, 48.0], [0.3, 60.0], [0.4, 67.0], [0.5, 72.0], [0.6, 75.0], [0.7, 77.0], [0.8, 80.0], [0.9, 84.0], [1.0, 86.0], [1.1, 89.0], [1.2, 90.0], [1.3, 93.0], [1.4, 95.0], [1.5, 98.0], [1.6, 101.0], [1.7, 103.0], [1.8, 106.0], [1.9, 108.0], [2.0, 112.0], [2.1, 114.0], [2.2, 116.0], [2.3, 118.0], [2.4, 120.0], [2.5, 122.0], [2.6, 123.0], [2.7, 125.0], [2.8, 127.0], [2.9, 128.0], [3.0, 129.0], [3.1, 130.0], [3.2, 131.0], [3.3, 132.0], [3.4, 133.0], [3.5, 133.0], [3.6, 134.0], [3.7, 135.0], [3.8, 136.0], [3.9, 136.0], [4.0, 137.0], [4.1, 138.0], [4.2, 139.0], [4.3, 139.0], [4.4, 140.0], [4.5, 140.0], [4.6, 141.0], [4.7, 141.0], [4.8, 142.0], [4.9, 142.0], [5.0, 143.0], [5.1, 143.0], [5.2, 144.0], [5.3, 144.0], [5.4, 145.0], [5.5, 145.0], [5.6, 146.0], [5.7, 146.0], [5.8, 147.0], [5.9, 147.0], [6.0, 148.0], [6.1, 148.0], [6.2, 149.0], [6.3, 149.0], [6.4, 150.0], [6.5, 150.0], [6.6, 151.0], [6.7, 151.0], [6.8, 151.0], [6.9, 152.0], [7.0, 152.0], [7.1, 152.0], [7.2, 153.0], [7.3, 153.0], [7.4, 154.0], [7.5, 154.0], [7.6, 154.0], [7.7, 155.0], [7.8, 155.0], [7.9, 156.0], [8.0, 156.0], [8.1, 156.0], [8.2, 157.0], [8.3, 157.0], [8.4, 157.0], [8.5, 158.0], [8.6, 158.0], [8.7, 158.0], [8.8, 159.0], [8.9, 159.0], [9.0, 160.0], [9.1, 160.0], [9.2, 161.0], [9.3, 161.0], [9.4, 161.0], [9.5, 161.0], [9.6, 162.0], [9.7, 162.0], [9.8, 162.0], [9.9, 163.0], [10.0, 163.0], [10.1, 163.0], [10.2, 164.0], [10.3, 164.0], [10.4, 164.0], [10.5, 165.0], [10.6, 165.0], [10.7, 165.0], [10.8, 166.0], [10.9, 166.0], [11.0, 166.0], [11.1, 166.0], [11.2, 167.0], [11.3, 167.0], [11.4, 167.0], [11.5, 168.0], [11.6, 168.0], [11.7, 168.0], [11.8, 168.0], [11.9, 169.0], [12.0, 169.0], [12.1, 169.0], [12.2, 169.0], [12.3, 170.0], [12.4, 170.0], [12.5, 170.0], [12.6, 170.0], [12.7, 171.0], [12.8, 171.0], [12.9, 171.0], [13.0, 171.0], [13.1, 171.0], [13.2, 172.0], [13.3, 172.0], [13.4, 172.0], [13.5, 172.0], [13.6, 173.0], [13.7, 173.0], [13.8, 173.0], [13.9, 173.0], [14.0, 173.0], [14.1, 174.0], [14.2, 174.0], [14.3, 174.0], [14.4, 174.0], [14.5, 174.0], [14.6, 175.0], [14.7, 175.0], [14.8, 175.0], [14.9, 175.0], [15.0, 175.0], [15.1, 176.0], [15.2, 176.0], [15.3, 176.0], [15.4, 176.0], [15.5, 176.0], [15.6, 177.0], [15.7, 177.0], [15.8, 177.0], [15.9, 177.0], [16.0, 177.0], [16.1, 178.0], [16.2, 178.0], [16.3, 178.0], [16.4, 178.0], [16.5, 179.0], [16.6, 179.0], [16.7, 179.0], [16.8, 179.0], [16.9, 179.0], [17.0, 180.0], [17.1, 180.0], [17.2, 180.0], [17.3, 180.0], [17.4, 180.0], [17.5, 180.0], [17.6, 181.0], [17.7, 181.0], [17.8, 181.0], [17.9, 181.0], [18.0, 181.0], [18.1, 182.0], [18.2, 182.0], [18.3, 182.0], [18.4, 182.0], [18.5, 182.0], [18.6, 182.0], [18.7, 183.0], [18.8, 183.0], [18.9, 183.0], [19.0, 183.0], [19.1, 183.0], [19.2, 183.0], [19.3, 184.0], [19.4, 184.0], [19.5, 184.0], [19.6, 184.0], [19.7, 184.0], [19.8, 184.0], [19.9, 185.0], [20.0, 185.0], [20.1, 185.0], [20.2, 185.0], [20.3, 185.0], [20.4, 185.0], [20.5, 186.0], [20.6, 186.0], [20.7, 186.0], [20.8, 186.0], [20.9, 186.0], [21.0, 186.0], [21.1, 187.0], [21.2, 187.0], [21.3, 187.0], [21.4, 187.0], [21.5, 187.0], [21.6, 187.0], [21.7, 188.0], [21.8, 188.0], [21.9, 188.0], [22.0, 188.0], [22.1, 188.0], [22.2, 188.0], [22.3, 188.0], [22.4, 189.0], [22.5, 189.0], [22.6, 189.0], [22.7, 189.0], [22.8, 189.0], [22.9, 189.0], [23.0, 190.0], [23.1, 190.0], [23.2, 190.0], [23.3, 190.0], [23.4, 190.0], [23.5, 191.0], [23.6, 191.0], [23.7, 191.0], [23.8, 191.0], [23.9, 191.0], [24.0, 191.0], [24.1, 191.0], [24.2, 192.0], [24.3, 192.0], [24.4, 192.0], [24.5, 192.0], [24.6, 192.0], [24.7, 192.0], [24.8, 192.0], [24.9, 192.0], [25.0, 193.0], [25.1, 193.0], [25.2, 193.0], [25.3, 193.0], [25.4, 193.0], [25.5, 193.0], [25.6, 193.0], [25.7, 194.0], [25.8, 194.0], [25.9, 194.0], [26.0, 194.0], [26.1, 194.0], [26.2, 194.0], [26.3, 195.0], [26.4, 195.0], [26.5, 195.0], [26.6, 195.0], [26.7, 195.0], [26.8, 195.0], [26.9, 196.0], [27.0, 196.0], [27.1, 196.0], [27.2, 196.0], [27.3, 196.0], [27.4, 196.0], [27.5, 197.0], [27.6, 197.0], [27.7, 197.0], [27.8, 197.0], [27.9, 197.0], [28.0, 197.0], [28.1, 198.0], [28.2, 198.0], [28.3, 198.0], [28.4, 198.0], [28.5, 198.0], [28.6, 198.0], [28.7, 199.0], [28.8, 199.0], [28.9, 199.0], [29.0, 199.0], [29.1, 199.0], [29.2, 199.0], [29.3, 199.0], [29.4, 200.0], [29.5, 200.0], [29.6, 200.0], [29.7, 200.0], [29.8, 200.0], [29.9, 200.0], [30.0, 200.0], [30.1, 201.0], [30.2, 201.0], [30.3, 201.0], [30.4, 201.0], [30.5, 201.0], [30.6, 201.0], [30.7, 201.0], [30.8, 201.0], [30.9, 202.0], [31.0, 202.0], [31.1, 202.0], [31.2, 202.0], [31.3, 202.0], [31.4, 202.0], [31.5, 203.0], [31.6, 203.0], [31.7, 203.0], [31.8, 203.0], [31.9, 203.0], [32.0, 203.0], [32.1, 204.0], [32.2, 204.0], [32.3, 204.0], [32.4, 204.0], [32.5, 204.0], [32.6, 204.0], [32.7, 204.0], [32.8, 205.0], [32.9, 205.0], [33.0, 205.0], [33.1, 205.0], [33.2, 205.0], [33.3, 205.0], [33.4, 206.0], [33.5, 206.0], [33.6, 206.0], [33.7, 206.0], [33.8, 206.0], [33.9, 207.0], [34.0, 207.0], [34.1, 207.0], [34.2, 207.0], [34.3, 207.0], [34.4, 207.0], [34.5, 207.0], [34.6, 207.0], [34.7, 208.0], [34.8, 208.0], [34.9, 208.0], [35.0, 208.0], [35.1, 208.0], [35.2, 209.0], [35.3, 209.0], [35.4, 209.0], [35.5, 209.0], [35.6, 209.0], [35.7, 209.0], [35.8, 210.0], [35.9, 210.0], [36.0, 210.0], [36.1, 210.0], [36.2, 210.0], [36.3, 210.0], [36.4, 211.0], [36.5, 211.0], [36.6, 211.0], [36.7, 211.0], [36.8, 211.0], [36.9, 211.0], [37.0, 211.0], [37.1, 212.0], [37.2, 212.0], [37.3, 212.0], [37.4, 212.0], [37.5, 212.0], [37.6, 213.0], [37.7, 213.0], [37.8, 213.0], [37.9, 213.0], [38.0, 213.0], [38.1, 214.0], [38.2, 214.0], [38.3, 214.0], [38.4, 214.0], [38.5, 214.0], [38.6, 214.0], [38.7, 214.0], [38.8, 215.0], [38.9, 215.0], [39.0, 215.0], [39.1, 215.0], [39.2, 215.0], [39.3, 215.0], [39.4, 216.0], [39.5, 216.0], [39.6, 216.0], [39.7, 216.0], [39.8, 216.0], [39.9, 217.0], [40.0, 217.0], [40.1, 217.0], [40.2, 217.0], [40.3, 217.0], [40.4, 217.0], [40.5, 218.0], [40.6, 218.0], [40.7, 218.0], [40.8, 218.0], [40.9, 218.0], [41.0, 218.0], [41.1, 219.0], [41.2, 219.0], [41.3, 219.0], [41.4, 219.0], [41.5, 219.0], [41.6, 220.0], [41.7, 220.0], [41.8, 220.0], [41.9, 220.0], [42.0, 220.0], [42.1, 221.0], [42.2, 221.0], [42.3, 221.0], [42.4, 221.0], [42.5, 222.0], [42.6, 222.0], [42.7, 222.0], [42.8, 222.0], [42.9, 222.0], [43.0, 222.0], [43.1, 223.0], [43.2, 223.0], [43.3, 223.0], [43.4, 223.0], [43.5, 223.0], [43.6, 223.0], [43.7, 224.0], [43.8, 224.0], [43.9, 224.0], [44.0, 224.0], [44.1, 224.0], [44.2, 225.0], [44.3, 225.0], [44.4, 225.0], [44.5, 225.0], [44.6, 225.0], [44.7, 226.0], [44.8, 226.0], [44.9, 226.0], [45.0, 226.0], [45.1, 226.0], [45.2, 227.0], [45.3, 227.0], [45.4, 227.0], [45.5, 227.0], [45.6, 227.0], [45.7, 228.0], [45.8, 228.0], [45.9, 228.0], [46.0, 228.0], [46.1, 228.0], [46.2, 229.0], [46.3, 229.0], [46.4, 229.0], [46.5, 229.0], [46.6, 229.0], [46.7, 230.0], [46.8, 230.0], [46.9, 230.0], [47.0, 230.0], [47.1, 230.0], [47.2, 231.0], [47.3, 231.0], [47.4, 231.0], [47.5, 231.0], [47.6, 232.0], [47.7, 232.0], [47.8, 232.0], [47.9, 233.0], [48.0, 233.0], [48.1, 233.0], [48.2, 233.0], [48.3, 234.0], [48.4, 234.0], [48.5, 234.0], [48.6, 234.0], [48.7, 234.0], [48.8, 235.0], [48.9, 235.0], [49.0, 235.0], [49.1, 236.0], [49.2, 236.0], [49.3, 236.0], [49.4, 236.0], [49.5, 237.0], [49.6, 237.0], [49.7, 237.0], [49.8, 238.0], [49.9, 238.0], [50.0, 238.0], [50.1, 238.0], [50.2, 239.0], [50.3, 239.0], [50.4, 239.0], [50.5, 239.0], [50.6, 240.0], [50.7, 240.0], [50.8, 240.0], [50.9, 240.0], [51.0, 241.0], [51.1, 241.0], [51.2, 241.0], [51.3, 242.0], [51.4, 242.0], [51.5, 242.0], [51.6, 242.0], [51.7, 243.0], [51.8, 243.0], [51.9, 243.0], [52.0, 244.0], [52.1, 244.0], [52.2, 244.0], [52.3, 245.0], [52.4, 245.0], [52.5, 245.0], [52.6, 245.0], [52.7, 246.0], [52.8, 246.0], [52.9, 246.0], [53.0, 246.0], [53.1, 247.0], [53.2, 247.0], [53.3, 247.0], [53.4, 248.0], [53.5, 248.0], [53.6, 248.0], [53.7, 248.0], [53.8, 249.0], [53.9, 249.0], [54.0, 249.0], [54.1, 250.0], [54.2, 250.0], [54.3, 250.0], [54.4, 250.0], [54.5, 251.0], [54.6, 251.0], [54.7, 252.0], [54.8, 252.0], [54.9, 252.0], [55.0, 253.0], [55.1, 253.0], [55.2, 253.0], [55.3, 254.0], [55.4, 254.0], [55.5, 254.0], [55.6, 254.0], [55.7, 255.0], [55.8, 255.0], [55.9, 255.0], [56.0, 256.0], [56.1, 256.0], [56.2, 256.0], [56.3, 257.0], [56.4, 257.0], [56.5, 257.0], [56.6, 257.0], [56.7, 257.0], [56.8, 258.0], [56.9, 258.0], [57.0, 258.0], [57.1, 258.0], [57.2, 259.0], [57.3, 259.0], [57.4, 259.0], [57.5, 259.0], [57.6, 260.0], [57.7, 260.0], [57.8, 260.0], [57.9, 261.0], [58.0, 261.0], [58.1, 261.0], [58.2, 262.0], [58.3, 262.0], [58.4, 262.0], [58.5, 263.0], [58.6, 263.0], [58.7, 263.0], [58.8, 264.0], [58.9, 264.0], [59.0, 264.0], [59.1, 265.0], [59.2, 265.0], [59.3, 265.0], [59.4, 266.0], [59.5, 266.0], [59.6, 266.0], [59.7, 267.0], [59.8, 267.0], [59.9, 267.0], [60.0, 268.0], [60.1, 268.0], [60.2, 269.0], [60.3, 269.0], [60.4, 269.0], [60.5, 270.0], [60.6, 270.0], [60.7, 270.0], [60.8, 271.0], [60.9, 271.0], [61.0, 271.0], [61.1, 272.0], [61.2, 272.0], [61.3, 273.0], [61.4, 273.0], [61.5, 273.0], [61.6, 274.0], [61.7, 274.0], [61.8, 274.0], [61.9, 275.0], [62.0, 275.0], [62.1, 276.0], [62.2, 276.0], [62.3, 277.0], [62.4, 277.0], [62.5, 277.0], [62.6, 278.0], [62.7, 278.0], [62.8, 279.0], [62.9, 279.0], [63.0, 280.0], [63.1, 280.0], [63.2, 281.0], [63.3, 281.0], [63.4, 282.0], [63.5, 282.0], [63.6, 282.0], [63.7, 283.0], [63.8, 283.0], [63.9, 284.0], [64.0, 284.0], [64.1, 284.0], [64.2, 285.0], [64.3, 285.0], [64.4, 286.0], [64.5, 286.0], [64.6, 286.0], [64.7, 287.0], [64.8, 287.0], [64.9, 287.0], [65.0, 288.0], [65.1, 288.0], [65.2, 289.0], [65.3, 289.0], [65.4, 290.0], [65.5, 290.0], [65.6, 291.0], [65.7, 291.0], [65.8, 292.0], [65.9, 292.0], [66.0, 293.0], [66.1, 293.0], [66.2, 294.0], [66.3, 294.0], [66.4, 295.0], [66.5, 296.0], [66.6, 296.0], [66.7, 296.0], [66.8, 297.0], [66.9, 297.0], [67.0, 298.0], [67.1, 298.0], [67.2, 299.0], [67.3, 299.0], [67.4, 300.0], [67.5, 301.0], [67.6, 301.0], [67.7, 302.0], [67.8, 302.0], [67.9, 302.0], [68.0, 303.0], [68.1, 303.0], [68.2, 304.0], [68.3, 304.0], [68.4, 305.0], [68.5, 305.0], [68.6, 306.0], [68.7, 306.0], [68.8, 306.0], [68.9, 307.0], [69.0, 307.0], [69.1, 308.0], [69.2, 308.0], [69.3, 309.0], [69.4, 310.0], [69.5, 310.0], [69.6, 311.0], [69.7, 311.0], [69.8, 312.0], [69.9, 312.0], [70.0, 313.0], [70.1, 314.0], [70.2, 314.0], [70.3, 314.0], [70.4, 315.0], [70.5, 315.0], [70.6, 316.0], [70.7, 316.0], [70.8, 317.0], [70.9, 318.0], [71.0, 318.0], [71.1, 319.0], [71.2, 319.0], [71.3, 320.0], [71.4, 321.0], [71.5, 321.0], [71.6, 322.0], [71.7, 322.0], [71.8, 323.0], [71.9, 323.0], [72.0, 324.0], [72.1, 325.0], [72.2, 325.0], [72.3, 326.0], [72.4, 327.0], [72.5, 327.0], [72.6, 328.0], [72.7, 329.0], [72.8, 329.0], [72.9, 330.0], [73.0, 331.0], [73.1, 332.0], [73.2, 333.0], [73.3, 333.0], [73.4, 334.0], [73.5, 335.0], [73.6, 335.0], [73.7, 336.0], [73.8, 336.0], [73.9, 337.0], [74.0, 338.0], [74.1, 338.0], [74.2, 339.0], [74.3, 340.0], [74.4, 341.0], [74.5, 342.0], [74.6, 343.0], [74.7, 344.0], [74.8, 344.0], [74.9, 346.0], [75.0, 346.0], [75.1, 347.0], [75.2, 348.0], [75.3, 349.0], [75.4, 350.0], [75.5, 350.0], [75.6, 352.0], [75.7, 352.0], [75.8, 353.0], [75.9, 354.0], [76.0, 355.0], [76.1, 356.0], [76.2, 357.0], [76.3, 358.0], [76.4, 359.0], [76.5, 360.0], [76.6, 361.0], [76.7, 362.0], [76.8, 363.0], [76.9, 364.0], [77.0, 365.0], [77.1, 366.0], [77.2, 367.0], [77.3, 368.0], [77.4, 369.0], [77.5, 370.0], [77.6, 371.0], [77.7, 371.0], [77.8, 372.0], [77.9, 373.0], [78.0, 374.0], [78.1, 375.0], [78.2, 376.0], [78.3, 376.0], [78.4, 377.0], [78.5, 378.0], [78.6, 380.0], [78.7, 381.0], [78.8, 382.0], [78.9, 383.0], [79.0, 383.0], [79.1, 385.0], [79.2, 386.0], [79.3, 387.0], [79.4, 388.0], [79.5, 389.0], [79.6, 389.0], [79.7, 390.0], [79.8, 391.0], [79.9, 392.0], [80.0, 393.0], [80.1, 393.0], [80.2, 394.0], [80.3, 395.0], [80.4, 396.0], [80.5, 397.0], [80.6, 397.0], [80.7, 398.0], [80.8, 399.0], [80.9, 400.0], [81.0, 400.0], [81.1, 401.0], [81.2, 402.0], [81.3, 402.0], [81.4, 403.0], [81.5, 404.0], [81.6, 405.0], [81.7, 406.0], [81.8, 407.0], [81.9, 408.0], [82.0, 409.0], [82.1, 410.0], [82.2, 411.0], [82.3, 411.0], [82.4, 412.0], [82.5, 413.0], [82.6, 414.0], [82.7, 415.0], [82.8, 415.0], [82.9, 416.0], [83.0, 416.0], [83.1, 417.0], [83.2, 418.0], [83.3, 419.0], [83.4, 420.0], [83.5, 421.0], [83.6, 421.0], [83.7, 422.0], [83.8, 423.0], [83.9, 423.0], [84.0, 424.0], [84.1, 425.0], [84.2, 425.0], [84.3, 426.0], [84.4, 427.0], [84.5, 428.0], [84.6, 429.0], [84.7, 429.0], [84.8, 430.0], [84.9, 431.0], [85.0, 432.0], [85.1, 433.0], [85.2, 433.0], [85.3, 434.0], [85.4, 435.0], [85.5, 436.0], [85.6, 437.0], [85.7, 438.0], [85.8, 439.0], [85.9, 440.0], [86.0, 441.0], [86.1, 442.0], [86.2, 443.0], [86.3, 444.0], [86.4, 445.0], [86.5, 446.0], [86.6, 447.0], [86.7, 448.0], [86.8, 449.0], [86.9, 449.0], [87.0, 450.0], [87.1, 451.0], [87.2, 452.0], [87.3, 454.0], [87.4, 455.0], [87.5, 456.0], [87.6, 457.0], [87.7, 458.0], [87.8, 459.0], [87.9, 459.0], [88.0, 460.0], [88.1, 460.0], [88.2, 461.0], [88.3, 462.0], [88.4, 463.0], [88.5, 464.0], [88.6, 465.0], [88.7, 466.0], [88.8, 466.0], [88.9, 467.0], [89.0, 468.0], [89.1, 469.0], [89.2, 470.0], [89.3, 471.0], [89.4, 472.0], [89.5, 473.0], [89.6, 474.0], [89.7, 475.0], [89.8, 475.0], [89.9, 476.0], [90.0, 477.0], [90.1, 477.0], [90.2, 478.0], [90.3, 479.0], [90.4, 480.0], [90.5, 481.0], [90.6, 482.0], [90.7, 482.0], [90.8, 483.0], [90.9, 484.0], [91.0, 485.0], [91.1, 486.0], [91.2, 486.0], [91.3, 487.0], [91.4, 488.0], [91.5, 489.0], [91.6, 490.0], [91.7, 491.0], [91.8, 492.0], [91.9, 493.0], [92.0, 494.0], [92.1, 495.0], [92.2, 496.0], [92.3, 497.0], [92.4, 498.0], [92.5, 499.0], [92.6, 500.0], [92.7, 501.0], [92.8, 502.0], [92.9, 503.0], [93.0, 504.0], [93.1, 505.0], [93.2, 506.0], [93.3, 507.0], [93.4, 508.0], [93.5, 509.0], [93.6, 510.0], [93.7, 511.0], [93.8, 513.0], [93.9, 514.0], [94.0, 516.0], [94.1, 518.0], [94.2, 519.0], [94.3, 521.0], [94.4, 522.0], [94.5, 523.0], [94.6, 525.0], [94.7, 526.0], [94.8, 527.0], [94.9, 528.0], [95.0, 530.0], [95.1, 531.0], [95.2, 533.0], [95.3, 535.0], [95.4, 536.0], [95.5, 538.0], [95.6, 540.0], [95.7, 541.0], [95.8, 543.0], [95.9, 545.0], [96.0, 546.0], [96.1, 548.0], [96.2, 549.0], [96.3, 551.0], [96.4, 553.0], [96.5, 555.0], [96.6, 556.0], [96.7, 558.0], [96.8, 559.0], [96.9, 559.0], [97.0, 561.0], [97.1, 562.0], [97.2, 564.0], [97.3, 566.0], [97.4, 567.0], [97.5, 570.0], [97.6, 571.0], [97.7, 572.0], [97.8, 574.0], [97.9, 576.0], [98.0, 578.0], [98.1, 582.0], [98.2, 584.0], [98.3, 586.0], [98.4, 589.0], [98.5, 592.0], [98.6, 595.0], [98.7, 601.0], [98.8, 605.0], [98.9, 609.0], [99.0, 613.0], [99.1, 617.0], [99.2, 623.0], [99.3, 635.0], [99.4, 644.0], [99.5, 656.0], [99.6, 667.0], [99.7, 675.0], [99.8, 691.0], [99.9, 735.0], [100.0, 936.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 7782.0, "series": [{"data": [[0.0, 319.0], [300.0, 2785.0], [600.0, 234.0], [700.0, 29.0], [400.0, 2390.0], [100.0, 5701.0], [200.0, 7782.0], [800.0, 8.0], [900.0, 3.0], [500.0, 1254.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1510.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 18995.0, "series": [{"data": [[0.0, 18995.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1510.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.24417784050819, "minX": 1.79686392E12, "maxY": 50.0, "series": [{"data": [[1.79686398E12, 50.0], [1.79686392E12, 46.24417784050819], [1.79686404E12, 49.53799621928166]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686404E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 45.07692307692309, "minX": 2.0, "maxY": 530.2222222222224, "series": [{"data": [[32.0, 181.34482758620692], [33.0, 204.62162162162167], [2.0, 171.5], [34.0, 160.13043478260872], [35.0, 161.36111111111111], [36.0, 201.31578947368422], [37.0, 187.22727272727272], [38.0, 171.56818181818176], [39.0, 188.52631578947367], [40.0, 297.89189189189193], [41.0, 247.45833333333331], [42.0, 358.5], [43.0, 460.0], [44.0, 530.2222222222224], [45.0, 462.6], [46.0, 481.625], [47.0, 458.0384615384615], [48.0, 406.7619047619048], [49.0, 514.9], [50.0, 286.1059953283166], [4.0, 176.5], [6.0, 224.0], [7.0, 447.7142857142857], [8.0, 50.2], [9.0, 45.07692307692309], [10.0, 104.07692307692307], [11.0, 84.92857142857142], [12.0, 85.66666666666667], [13.0, 102.34615384615384], [14.0, 84.4074074074074], [15.0, 85.0967741935484], [16.0, 139.43333333333334], [17.0, 104.09375], [18.0, 105.44117647058823], [19.0, 162.7], [20.0, 151.3793103448276], [21.0, 96.12500000000001], [22.0, 118.65625000000001], [23.0, 165.51724137931035], [24.0, 152.54166666666669], [25.0, 211.1034482758621], [26.0, 159.05714285714288], [27.0, 142.47222222222223], [28.0, 153.38888888888889], [29.0, 175.5185185185185], [30.0, 203.02777777777777], [31.0, 156.25641025641025]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.64267251889804, 280.1657156791039]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 7846.833333333333, "minX": 1.79686392E12, "maxY": 49703.98333333333, "series": [{"data": [[1.79686398E12, 49703.98333333333], [1.79686392E12, 32684.166666666668], [1.79686404E12, 12201.416666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686398E12, 31965.833333333332], [1.79686392E12, 21018.833333333332], [1.79686404E12, 7846.833333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686404E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 224.31909262759928, "minX": 1.79686392E12, "maxY": 304.0320395201128, "series": [{"data": [[1.79686398E12, 278.1816241299317], [1.79686392E12, 304.0320395201128], [1.79686404E12, 224.31909262759928]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686404E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 224.3122873345935, "minX": 1.79686392E12, "maxY": 304.0153846153841, "series": [{"data": [[1.79686398E12, 278.1754988399081], [1.79686392E12, 304.0153846153841], [1.79686404E12, 224.3122873345935]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686404E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686392E12, "maxY": 1.3429781227946438, "series": [{"data": [[1.79686398E12, 1.0954988399071965], [1.79686392E12, 1.3429781227946438], [1.79686404E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686404E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 20.0, "minX": 1.79686392E12, "maxY": 936.0, "series": [{"data": [[1.79686398E12, 936.0], [1.79686392E12, 932.0], [1.79686404E12, 467.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686398E12, 481.39999999999964], [1.79686392E12, 492.0], [1.79686404E12, 290.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686398E12, 630.2399999999998], [1.79686392E12, 603.0], [1.79686404E12, 416.6199999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686398E12, 547.0], [1.79686392E12, 533.0], [1.79686404E12, 342.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686398E12, 77.0], [1.79686392E12, 20.0], [1.79686404E12, 130.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686398E12, 230.0], [1.79686392E12, 272.0], [1.79686404E12, 211.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686404E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 58.0, "minX": 2.0, "maxY": 615.5, "series": [{"data": [[2.0, 259.5], [73.0, 574.0], [78.0, 615.5], [87.0, 494.0], [84.0, 532.5], [90.0, 555.0], [94.0, 529.0], [95.0, 534.0], [92.0, 425.5], [96.0, 491.0], [97.0, 529.0], [98.0, 535.0], [102.0, 495.0], [106.0, 446.5], [107.0, 476.0], [110.0, 461.5], [109.0, 474.0], [108.0, 459.0], [114.0, 365.0], [115.0, 421.0], [113.0, 426.0], [112.0, 439.5], [117.0, 58.0], [119.0, 357.0], [116.0, 471.5], [123.0, 394.0], [122.0, 396.0], [125.0, 386.0], [127.0, 402.0], [135.0, 394.0], [130.0, 446.0], [138.0, 89.0], [143.0, 311.0], [144.0, 246.0], [147.0, 188.0], [146.0, 332.5], [154.0, 289.5], [156.0, 319.0], [153.0, 319.0], [158.0, 269.5], [157.0, 335.0], [163.0, 106.0], [164.0, 293.5], [166.0, 270.5], [161.0, 225.0], [162.0, 404.0], [160.0, 306.0], [169.0, 162.0], [170.0, 285.0], [174.0, 236.0], [182.0, 234.0], [179.0, 242.0], [177.0, 236.0], [181.0, 279.0], [185.0, 249.0], [184.0, 247.5], [188.0, 258.0], [191.0, 247.0], [189.0, 235.0], [187.0, 270.0], [198.0, 244.5], [199.0, 219.0], [197.0, 268.0], [207.0, 237.0], [202.0, 237.5], [206.0, 225.5], [208.0, 197.0], [212.0, 214.0], [221.0, 201.0], [217.0, 193.0], [222.0, 215.5], [216.0, 207.0], [219.0, 211.0], [227.0, 246.0], [225.0, 214.0], [231.0, 205.0], [229.0, 185.0], [233.0, 202.0], [232.0, 211.0], [237.0, 210.0], [238.0, 203.0], [234.0, 209.0], [235.0, 214.0], [243.0, 195.0], [240.0, 218.5], [247.0, 194.0], [244.0, 191.0], [255.0, 199.0], [248.0, 197.5], [257.0, 193.0], [258.0, 185.0], [264.0, 192.0], [277.0, 170.0], [278.0, 160.0], [290.0, 161.0], [291.0, 173.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 291.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 58.0, "minX": 2.0, "maxY": 615.5, "series": [{"data": [[2.0, 257.0], [73.0, 574.0], [78.0, 615.5], [87.0, 493.0], [84.0, 532.5], [90.0, 555.0], [94.0, 529.0], [95.0, 534.0], [92.0, 425.5], [96.0, 491.0], [97.0, 529.0], [98.0, 535.0], [102.0, 495.0], [106.0, 446.5], [107.0, 476.0], [110.0, 461.0], [109.0, 474.0], [108.0, 459.0], [114.0, 365.0], [115.0, 421.0], [113.0, 426.0], [112.0, 439.5], [117.0, 58.0], [119.0, 357.0], [116.0, 471.5], [123.0, 394.0], [122.0, 396.0], [125.0, 386.0], [127.0, 402.0], [135.0, 394.0], [130.0, 446.0], [138.0, 89.0], [143.0, 311.0], [144.0, 246.0], [147.0, 188.0], [146.0, 332.5], [154.0, 289.5], [156.0, 319.0], [153.0, 319.0], [158.0, 269.5], [157.0, 335.0], [163.0, 106.0], [164.0, 293.5], [166.0, 270.5], [161.0, 225.0], [162.0, 404.0], [160.0, 306.0], [169.0, 162.0], [170.0, 285.0], [174.0, 236.0], [182.0, 234.0], [179.0, 242.0], [177.0, 236.0], [181.0, 279.0], [185.0, 249.0], [184.0, 247.5], [188.0, 258.0], [191.0, 247.0], [189.0, 235.0], [187.0, 270.0], [198.0, 244.0], [199.0, 218.0], [197.0, 268.0], [207.0, 237.0], [202.0, 237.5], [206.0, 225.5], [208.0, 197.0], [212.0, 214.0], [221.0, 201.0], [217.0, 193.0], [222.0, 215.5], [216.0, 207.0], [219.0, 211.0], [227.0, 246.0], [225.0, 214.0], [231.0, 205.0], [229.0, 185.0], [233.0, 202.0], [232.0, 211.0], [237.0, 210.0], [238.0, 203.0], [234.0, 209.0], [235.0, 214.0], [243.0, 195.0], [240.0, 218.5], [247.0, 194.0], [244.0, 191.0], [255.0, 199.0], [248.0, 197.5], [257.0, 193.0], [258.0, 184.5], [264.0, 192.0], [277.0, 170.0], [278.0, 160.0], [290.0, 161.0], [291.0, 173.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 291.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 43.25, "minX": 1.79686392E12, "maxY": 179.6, "series": [{"data": [[1.79686398E12, 179.6], [1.79686392E12, 118.9], [1.79686404E12, 43.25]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686404E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 44.083333333333336, "minX": 1.79686392E12, "maxY": 179.58333333333334, "series": [{"data": [[1.79686398E12, 179.58333333333334], [1.79686392E12, 118.08333333333333], [1.79686404E12, 44.083333333333336]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686404E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 44.083333333333336, "minX": 1.79686392E12, "maxY": 179.58333333333334, "series": [{"data": [[1.79686398E12, 179.58333333333334], [1.79686392E12, 118.08333333333333], [1.79686404E12, 44.083333333333336]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686404E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 44.083333333333336, "minX": 1.79686392E12, "maxY": 179.58333333333334, "series": [{"data": [[1.79686398E12, 179.58333333333334], [1.79686392E12, 118.08333333333333], [1.79686404E12, 44.083333333333336]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686404E12, "title": "Total Transactions Per Second"}},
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

