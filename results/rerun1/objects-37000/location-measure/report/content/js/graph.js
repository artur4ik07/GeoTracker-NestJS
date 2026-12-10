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
        data: {"result": {"minY": 27.0, "minX": 0.0, "maxY": 898.0, "series": [{"data": [[0.0, 27.0], [0.1, 46.0], [0.2, 53.0], [0.3, 62.0], [0.4, 70.0], [0.5, 77.0], [0.6, 80.0], [0.7, 88.0], [0.8, 97.0], [0.9, 101.0], [1.0, 106.0], [1.1, 111.0], [1.2, 116.0], [1.3, 120.0], [1.4, 125.0], [1.5, 131.0], [1.6, 135.0], [1.7, 140.0], [1.8, 146.0], [1.9, 150.0], [2.0, 154.0], [2.1, 157.0], [2.2, 159.0], [2.3, 162.0], [2.4, 165.0], [2.5, 168.0], [2.6, 171.0], [2.7, 172.0], [2.8, 174.0], [2.9, 176.0], [3.0, 178.0], [3.1, 180.0], [3.2, 181.0], [3.3, 182.0], [3.4, 183.0], [3.5, 184.0], [3.6, 184.0], [3.7, 185.0], [3.8, 185.0], [3.9, 186.0], [4.0, 187.0], [4.1, 187.0], [4.2, 188.0], [4.3, 188.0], [4.4, 189.0], [4.5, 189.0], [4.6, 190.0], [4.7, 190.0], [4.8, 191.0], [4.9, 191.0], [5.0, 192.0], [5.1, 193.0], [5.2, 193.0], [5.3, 194.0], [5.4, 194.0], [5.5, 194.0], [5.6, 195.0], [5.7, 195.0], [5.8, 196.0], [5.9, 196.0], [6.0, 196.0], [6.1, 197.0], [6.2, 197.0], [6.3, 198.0], [6.4, 198.0], [6.5, 198.0], [6.6, 198.0], [6.7, 199.0], [6.8, 199.0], [6.9, 199.0], [7.0, 200.0], [7.1, 200.0], [7.2, 200.0], [7.3, 200.0], [7.4, 201.0], [7.5, 201.0], [7.6, 201.0], [7.7, 201.0], [7.8, 202.0], [7.9, 202.0], [8.0, 202.0], [8.1, 203.0], [8.2, 203.0], [8.3, 203.0], [8.4, 203.0], [8.5, 203.0], [8.6, 204.0], [8.7, 204.0], [8.8, 204.0], [8.9, 204.0], [9.0, 205.0], [9.1, 205.0], [9.2, 205.0], [9.3, 205.0], [9.4, 206.0], [9.5, 206.0], [9.6, 206.0], [9.7, 206.0], [9.8, 206.0], [9.9, 207.0], [10.0, 207.0], [10.1, 207.0], [10.2, 207.0], [10.3, 208.0], [10.4, 208.0], [10.5, 208.0], [10.6, 208.0], [10.7, 208.0], [10.8, 209.0], [10.9, 209.0], [11.0, 209.0], [11.1, 209.0], [11.2, 209.0], [11.3, 210.0], [11.4, 210.0], [11.5, 210.0], [11.6, 210.0], [11.7, 210.0], [11.8, 210.0], [11.9, 211.0], [12.0, 211.0], [12.1, 211.0], [12.2, 211.0], [12.3, 211.0], [12.4, 212.0], [12.5, 212.0], [12.6, 212.0], [12.7, 212.0], [12.8, 212.0], [12.9, 212.0], [13.0, 213.0], [13.1, 213.0], [13.2, 213.0], [13.3, 213.0], [13.4, 213.0], [13.5, 214.0], [13.6, 214.0], [13.7, 214.0], [13.8, 214.0], [13.9, 214.0], [14.0, 215.0], [14.1, 215.0], [14.2, 215.0], [14.3, 215.0], [14.4, 215.0], [14.5, 215.0], [14.6, 216.0], [14.7, 216.0], [14.8, 216.0], [14.9, 216.0], [15.0, 216.0], [15.1, 216.0], [15.2, 217.0], [15.3, 217.0], [15.4, 217.0], [15.5, 217.0], [15.6, 217.0], [15.7, 217.0], [15.8, 217.0], [15.9, 218.0], [16.0, 218.0], [16.1, 218.0], [16.2, 218.0], [16.3, 218.0], [16.4, 218.0], [16.5, 218.0], [16.6, 219.0], [16.7, 219.0], [16.8, 219.0], [16.9, 219.0], [17.0, 219.0], [17.1, 219.0], [17.2, 220.0], [17.3, 220.0], [17.4, 220.0], [17.5, 220.0], [17.6, 220.0], [17.7, 220.0], [17.8, 220.0], [17.9, 221.0], [18.0, 221.0], [18.1, 221.0], [18.2, 221.0], [18.3, 221.0], [18.4, 221.0], [18.5, 221.0], [18.6, 221.0], [18.7, 221.0], [18.8, 222.0], [18.9, 222.0], [19.0, 222.0], [19.1, 222.0], [19.2, 222.0], [19.3, 222.0], [19.4, 222.0], [19.5, 223.0], [19.6, 223.0], [19.7, 223.0], [19.8, 223.0], [19.9, 223.0], [20.0, 223.0], [20.1, 223.0], [20.2, 223.0], [20.3, 224.0], [20.4, 224.0], [20.5, 224.0], [20.6, 224.0], [20.7, 224.0], [20.8, 224.0], [20.9, 224.0], [21.0, 224.0], [21.1, 225.0], [21.2, 225.0], [21.3, 225.0], [21.4, 225.0], [21.5, 225.0], [21.6, 225.0], [21.7, 225.0], [21.8, 225.0], [21.9, 226.0], [22.0, 226.0], [22.1, 226.0], [22.2, 226.0], [22.3, 226.0], [22.4, 226.0], [22.5, 226.0], [22.6, 226.0], [22.7, 227.0], [22.8, 227.0], [22.9, 227.0], [23.0, 227.0], [23.1, 227.0], [23.2, 227.0], [23.3, 227.0], [23.4, 227.0], [23.5, 228.0], [23.6, 228.0], [23.7, 228.0], [23.8, 228.0], [23.9, 228.0], [24.0, 228.0], [24.1, 228.0], [24.2, 228.0], [24.3, 228.0], [24.4, 228.0], [24.5, 229.0], [24.6, 229.0], [24.7, 229.0], [24.8, 229.0], [24.9, 229.0], [25.0, 229.0], [25.1, 229.0], [25.2, 229.0], [25.3, 229.0], [25.4, 230.0], [25.5, 230.0], [25.6, 230.0], [25.7, 230.0], [25.8, 230.0], [25.9, 230.0], [26.0, 230.0], [26.1, 230.0], [26.2, 231.0], [26.3, 231.0], [26.4, 231.0], [26.5, 231.0], [26.6, 231.0], [26.7, 231.0], [26.8, 231.0], [26.9, 231.0], [27.0, 232.0], [27.1, 232.0], [27.2, 232.0], [27.3, 232.0], [27.4, 232.0], [27.5, 232.0], [27.6, 232.0], [27.7, 232.0], [27.8, 233.0], [27.9, 233.0], [28.0, 233.0], [28.1, 233.0], [28.2, 233.0], [28.3, 233.0], [28.4, 233.0], [28.5, 233.0], [28.6, 233.0], [28.7, 234.0], [28.8, 234.0], [28.9, 234.0], [29.0, 234.0], [29.1, 234.0], [29.2, 234.0], [29.3, 234.0], [29.4, 234.0], [29.5, 234.0], [29.6, 235.0], [29.7, 235.0], [29.8, 235.0], [29.9, 235.0], [30.0, 235.0], [30.1, 235.0], [30.2, 236.0], [30.3, 236.0], [30.4, 236.0], [30.5, 236.0], [30.6, 236.0], [30.7, 236.0], [30.8, 236.0], [30.9, 236.0], [31.0, 237.0], [31.1, 237.0], [31.2, 237.0], [31.3, 237.0], [31.4, 237.0], [31.5, 237.0], [31.6, 237.0], [31.7, 238.0], [31.8, 238.0], [31.9, 238.0], [32.0, 238.0], [32.1, 238.0], [32.2, 238.0], [32.3, 238.0], [32.4, 239.0], [32.5, 239.0], [32.6, 239.0], [32.7, 239.0], [32.8, 239.0], [32.9, 239.0], [33.0, 239.0], [33.1, 240.0], [33.2, 240.0], [33.3, 240.0], [33.4, 240.0], [33.5, 240.0], [33.6, 240.0], [33.7, 240.0], [33.8, 241.0], [33.9, 241.0], [34.0, 241.0], [34.1, 241.0], [34.2, 241.0], [34.3, 241.0], [34.4, 241.0], [34.5, 241.0], [34.6, 242.0], [34.7, 242.0], [34.8, 242.0], [34.9, 242.0], [35.0, 242.0], [35.1, 242.0], [35.2, 242.0], [35.3, 243.0], [35.4, 243.0], [35.5, 243.0], [35.6, 243.0], [35.7, 243.0], [35.8, 243.0], [35.9, 243.0], [36.0, 244.0], [36.1, 244.0], [36.2, 244.0], [36.3, 244.0], [36.4, 244.0], [36.5, 244.0], [36.6, 244.0], [36.7, 245.0], [36.8, 245.0], [36.9, 245.0], [37.0, 245.0], [37.1, 245.0], [37.2, 245.0], [37.3, 245.0], [37.4, 246.0], [37.5, 246.0], [37.6, 246.0], [37.7, 246.0], [37.8, 246.0], [37.9, 246.0], [38.0, 246.0], [38.1, 247.0], [38.2, 247.0], [38.3, 247.0], [38.4, 247.0], [38.5, 247.0], [38.6, 247.0], [38.7, 247.0], [38.8, 248.0], [38.9, 248.0], [39.0, 248.0], [39.1, 248.0], [39.2, 248.0], [39.3, 248.0], [39.4, 248.0], [39.5, 248.0], [39.6, 249.0], [39.7, 249.0], [39.8, 249.0], [39.9, 249.0], [40.0, 249.0], [40.1, 249.0], [40.2, 250.0], [40.3, 250.0], [40.4, 250.0], [40.5, 250.0], [40.6, 250.0], [40.7, 250.0], [40.8, 250.0], [40.9, 250.0], [41.0, 251.0], [41.1, 251.0], [41.2, 251.0], [41.3, 251.0], [41.4, 251.0], [41.5, 251.0], [41.6, 252.0], [41.7, 252.0], [41.8, 252.0], [41.9, 252.0], [42.0, 252.0], [42.1, 252.0], [42.2, 253.0], [42.3, 253.0], [42.4, 253.0], [42.5, 253.0], [42.6, 253.0], [42.7, 253.0], [42.8, 254.0], [42.9, 254.0], [43.0, 254.0], [43.1, 254.0], [43.2, 254.0], [43.3, 255.0], [43.4, 255.0], [43.5, 255.0], [43.6, 255.0], [43.7, 255.0], [43.8, 256.0], [43.9, 256.0], [44.0, 256.0], [44.1, 256.0], [44.2, 257.0], [44.3, 257.0], [44.4, 257.0], [44.5, 257.0], [44.6, 257.0], [44.7, 257.0], [44.8, 258.0], [44.9, 258.0], [45.0, 258.0], [45.1, 258.0], [45.2, 258.0], [45.3, 258.0], [45.4, 258.0], [45.5, 259.0], [45.6, 259.0], [45.7, 259.0], [45.8, 259.0], [45.9, 259.0], [46.0, 259.0], [46.1, 260.0], [46.2, 260.0], [46.3, 260.0], [46.4, 260.0], [46.5, 260.0], [46.6, 260.0], [46.7, 261.0], [46.8, 261.0], [46.9, 261.0], [47.0, 261.0], [47.1, 261.0], [47.2, 261.0], [47.3, 262.0], [47.4, 262.0], [47.5, 262.0], [47.6, 262.0], [47.7, 262.0], [47.8, 262.0], [47.9, 263.0], [48.0, 263.0], [48.1, 263.0], [48.2, 263.0], [48.3, 263.0], [48.4, 263.0], [48.5, 264.0], [48.6, 264.0], [48.7, 264.0], [48.8, 264.0], [48.9, 264.0], [49.0, 265.0], [49.1, 265.0], [49.2, 265.0], [49.3, 265.0], [49.4, 265.0], [49.5, 265.0], [49.6, 265.0], [49.7, 266.0], [49.8, 266.0], [49.9, 266.0], [50.0, 266.0], [50.1, 266.0], [50.2, 266.0], [50.3, 267.0], [50.4, 267.0], [50.5, 267.0], [50.6, 267.0], [50.7, 267.0], [50.8, 267.0], [50.9, 268.0], [51.0, 268.0], [51.1, 268.0], [51.2, 268.0], [51.3, 268.0], [51.4, 269.0], [51.5, 269.0], [51.6, 269.0], [51.7, 269.0], [51.8, 269.0], [51.9, 269.0], [52.0, 269.0], [52.1, 270.0], [52.2, 270.0], [52.3, 270.0], [52.4, 270.0], [52.5, 270.0], [52.6, 270.0], [52.7, 271.0], [52.8, 271.0], [52.9, 271.0], [53.0, 271.0], [53.1, 271.0], [53.2, 271.0], [53.3, 272.0], [53.4, 272.0], [53.5, 272.0], [53.6, 272.0], [53.7, 272.0], [53.8, 272.0], [53.9, 273.0], [54.0, 273.0], [54.1, 273.0], [54.2, 273.0], [54.3, 273.0], [54.4, 274.0], [54.5, 274.0], [54.6, 274.0], [54.7, 274.0], [54.8, 274.0], [54.9, 275.0], [55.0, 275.0], [55.1, 275.0], [55.2, 275.0], [55.3, 275.0], [55.4, 276.0], [55.5, 276.0], [55.6, 276.0], [55.7, 276.0], [55.8, 276.0], [55.9, 277.0], [56.0, 277.0], [56.1, 277.0], [56.2, 277.0], [56.3, 277.0], [56.4, 278.0], [56.5, 278.0], [56.6, 278.0], [56.7, 278.0], [56.8, 279.0], [56.9, 279.0], [57.0, 279.0], [57.1, 279.0], [57.2, 279.0], [57.3, 280.0], [57.4, 280.0], [57.5, 280.0], [57.6, 280.0], [57.7, 281.0], [57.8, 281.0], [57.9, 281.0], [58.0, 281.0], [58.1, 281.0], [58.2, 281.0], [58.3, 281.0], [58.4, 282.0], [58.5, 282.0], [58.6, 282.0], [58.7, 282.0], [58.8, 283.0], [58.9, 283.0], [59.0, 283.0], [59.1, 283.0], [59.2, 284.0], [59.3, 284.0], [59.4, 284.0], [59.5, 284.0], [59.6, 284.0], [59.7, 285.0], [59.8, 285.0], [59.9, 285.0], [60.0, 285.0], [60.1, 286.0], [60.2, 286.0], [60.3, 286.0], [60.4, 286.0], [60.5, 287.0], [60.6, 287.0], [60.7, 287.0], [60.8, 288.0], [60.9, 288.0], [61.0, 288.0], [61.1, 288.0], [61.2, 289.0], [61.3, 289.0], [61.4, 289.0], [61.5, 289.0], [61.6, 290.0], [61.7, 290.0], [61.8, 290.0], [61.9, 291.0], [62.0, 291.0], [62.1, 291.0], [62.2, 292.0], [62.3, 292.0], [62.4, 292.0], [62.5, 292.0], [62.6, 293.0], [62.7, 293.0], [62.8, 293.0], [62.9, 294.0], [63.0, 294.0], [63.1, 294.0], [63.2, 294.0], [63.3, 295.0], [63.4, 295.0], [63.5, 295.0], [63.6, 296.0], [63.7, 296.0], [63.8, 297.0], [63.9, 297.0], [64.0, 297.0], [64.1, 298.0], [64.2, 298.0], [64.3, 298.0], [64.4, 299.0], [64.5, 299.0], [64.6, 299.0], [64.7, 300.0], [64.8, 300.0], [64.9, 301.0], [65.0, 301.0], [65.1, 301.0], [65.2, 302.0], [65.3, 302.0], [65.4, 303.0], [65.5, 303.0], [65.6, 303.0], [65.7, 304.0], [65.8, 304.0], [65.9, 304.0], [66.0, 305.0], [66.1, 305.0], [66.2, 305.0], [66.3, 306.0], [66.4, 306.0], [66.5, 307.0], [66.6, 307.0], [66.7, 307.0], [66.8, 308.0], [66.9, 308.0], [67.0, 309.0], [67.1, 309.0], [67.2, 309.0], [67.3, 310.0], [67.4, 310.0], [67.5, 311.0], [67.6, 311.0], [67.7, 312.0], [67.8, 312.0], [67.9, 313.0], [68.0, 313.0], [68.1, 314.0], [68.2, 314.0], [68.3, 314.0], [68.4, 315.0], [68.5, 315.0], [68.6, 315.0], [68.7, 316.0], [68.8, 316.0], [68.9, 317.0], [69.0, 317.0], [69.1, 318.0], [69.2, 318.0], [69.3, 319.0], [69.4, 319.0], [69.5, 320.0], [69.6, 320.0], [69.7, 321.0], [69.8, 321.0], [69.9, 322.0], [70.0, 322.0], [70.1, 323.0], [70.2, 323.0], [70.3, 324.0], [70.4, 324.0], [70.5, 325.0], [70.6, 325.0], [70.7, 326.0], [70.8, 326.0], [70.9, 327.0], [71.0, 327.0], [71.1, 328.0], [71.2, 328.0], [71.3, 329.0], [71.4, 329.0], [71.5, 330.0], [71.6, 330.0], [71.7, 331.0], [71.8, 331.0], [71.9, 332.0], [72.0, 332.0], [72.1, 333.0], [72.2, 333.0], [72.3, 334.0], [72.4, 334.0], [72.5, 335.0], [72.6, 335.0], [72.7, 335.0], [72.8, 336.0], [72.9, 337.0], [73.0, 337.0], [73.1, 338.0], [73.2, 338.0], [73.3, 338.0], [73.4, 339.0], [73.5, 339.0], [73.6, 340.0], [73.7, 340.0], [73.8, 341.0], [73.9, 341.0], [74.0, 342.0], [74.1, 342.0], [74.2, 342.0], [74.3, 343.0], [74.4, 344.0], [74.5, 344.0], [74.6, 345.0], [74.7, 345.0], [74.8, 346.0], [74.9, 346.0], [75.0, 346.0], [75.1, 347.0], [75.2, 347.0], [75.3, 347.0], [75.4, 348.0], [75.5, 348.0], [75.6, 348.0], [75.7, 349.0], [75.8, 349.0], [75.9, 350.0], [76.0, 350.0], [76.1, 351.0], [76.2, 351.0], [76.3, 352.0], [76.4, 352.0], [76.5, 353.0], [76.6, 353.0], [76.7, 354.0], [76.8, 354.0], [76.9, 355.0], [77.0, 355.0], [77.1, 356.0], [77.2, 357.0], [77.3, 357.0], [77.4, 358.0], [77.5, 358.0], [77.6, 359.0], [77.7, 359.0], [77.8, 360.0], [77.9, 360.0], [78.0, 360.0], [78.1, 361.0], [78.2, 361.0], [78.3, 362.0], [78.4, 362.0], [78.5, 363.0], [78.6, 363.0], [78.7, 364.0], [78.8, 364.0], [78.9, 365.0], [79.0, 365.0], [79.1, 366.0], [79.2, 366.0], [79.3, 367.0], [79.4, 367.0], [79.5, 368.0], [79.6, 368.0], [79.7, 369.0], [79.8, 370.0], [79.9, 370.0], [80.0, 370.0], [80.1, 371.0], [80.2, 372.0], [80.3, 372.0], [80.4, 373.0], [80.5, 373.0], [80.6, 373.0], [80.7, 374.0], [80.8, 374.0], [80.9, 374.0], [81.0, 375.0], [81.1, 375.0], [81.2, 376.0], [81.3, 377.0], [81.4, 377.0], [81.5, 378.0], [81.6, 378.0], [81.7, 379.0], [81.8, 379.0], [81.9, 380.0], [82.0, 380.0], [82.1, 381.0], [82.2, 381.0], [82.3, 382.0], [82.4, 382.0], [82.5, 383.0], [82.6, 383.0], [82.7, 384.0], [82.8, 384.0], [82.9, 385.0], [83.0, 385.0], [83.1, 386.0], [83.2, 387.0], [83.3, 387.0], [83.4, 388.0], [83.5, 388.0], [83.6, 389.0], [83.7, 389.0], [83.8, 390.0], [83.9, 390.0], [84.0, 391.0], [84.1, 391.0], [84.2, 392.0], [84.3, 393.0], [84.4, 393.0], [84.5, 394.0], [84.6, 395.0], [84.7, 395.0], [84.8, 396.0], [84.9, 397.0], [85.0, 397.0], [85.1, 398.0], [85.2, 399.0], [85.3, 399.0], [85.4, 400.0], [85.5, 401.0], [85.6, 401.0], [85.7, 402.0], [85.8, 402.0], [85.9, 403.0], [86.0, 403.0], [86.1, 404.0], [86.2, 405.0], [86.3, 406.0], [86.4, 406.0], [86.5, 407.0], [86.6, 408.0], [86.7, 408.0], [86.8, 409.0], [86.9, 409.0], [87.0, 410.0], [87.1, 411.0], [87.2, 411.0], [87.3, 412.0], [87.4, 413.0], [87.5, 413.0], [87.6, 414.0], [87.7, 415.0], [87.8, 416.0], [87.9, 416.0], [88.0, 417.0], [88.1, 417.0], [88.2, 418.0], [88.3, 419.0], [88.4, 420.0], [88.5, 421.0], [88.6, 422.0], [88.7, 422.0], [88.8, 423.0], [88.9, 424.0], [89.0, 424.0], [89.1, 425.0], [89.2, 426.0], [89.3, 426.0], [89.4, 427.0], [89.5, 428.0], [89.6, 428.0], [89.7, 428.0], [89.8, 429.0], [89.9, 429.0], [90.0, 430.0], [90.1, 430.0], [90.2, 431.0], [90.3, 432.0], [90.4, 432.0], [90.5, 433.0], [90.6, 434.0], [90.7, 434.0], [90.8, 435.0], [90.9, 436.0], [91.0, 437.0], [91.1, 438.0], [91.2, 439.0], [91.3, 440.0], [91.4, 441.0], [91.5, 442.0], [91.6, 443.0], [91.7, 443.0], [91.8, 444.0], [91.9, 445.0], [92.0, 446.0], [92.1, 448.0], [92.2, 449.0], [92.3, 450.0], [92.4, 451.0], [92.5, 452.0], [92.6, 453.0], [92.7, 454.0], [92.8, 455.0], [92.9, 456.0], [93.0, 458.0], [93.1, 460.0], [93.2, 462.0], [93.3, 464.0], [93.4, 465.0], [93.5, 467.0], [93.6, 468.0], [93.7, 470.0], [93.8, 472.0], [93.9, 473.0], [94.0, 476.0], [94.1, 478.0], [94.2, 480.0], [94.3, 481.0], [94.4, 483.0], [94.5, 484.0], [94.6, 485.0], [94.7, 486.0], [94.8, 487.0], [94.9, 489.0], [95.0, 491.0], [95.1, 493.0], [95.2, 494.0], [95.3, 495.0], [95.4, 497.0], [95.5, 500.0], [95.6, 501.0], [95.7, 503.0], [95.8, 506.0], [95.9, 509.0], [96.0, 511.0], [96.1, 513.0], [96.2, 515.0], [96.3, 517.0], [96.4, 520.0], [96.5, 524.0], [96.6, 526.0], [96.7, 530.0], [96.8, 531.0], [96.9, 534.0], [97.0, 536.0], [97.1, 538.0], [97.2, 542.0], [97.3, 546.0], [97.4, 551.0], [97.5, 555.0], [97.6, 558.0], [97.7, 560.0], [97.8, 564.0], [97.9, 567.0], [98.0, 571.0], [98.1, 574.0], [98.2, 579.0], [98.3, 582.0], [98.4, 585.0], [98.5, 587.0], [98.6, 590.0], [98.7, 594.0], [98.8, 597.0], [98.9, 601.0], [99.0, 606.0], [99.1, 610.0], [99.2, 613.0], [99.3, 615.0], [99.4, 619.0], [99.5, 621.0], [99.6, 625.0], [99.7, 632.0], [99.8, 647.0], [99.9, 662.0], [100.0, 898.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 11225.0, "series": [{"data": [[0.0, 168.0], [600.0, 212.0], [300.0, 4037.0], [700.0, 3.0], [200.0, 11225.0], [100.0, 1193.0], [800.0, 6.0], [400.0, 1981.0], [500.0, 657.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 871.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 18611.0, "series": [{"data": [[0.0, 18611.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 871.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 45.052779580358994, "minX": 1.79685828E12, "maxY": 50.0, "series": [{"data": [[1.79685834E12, 50.0], [1.7968584E12, 49.7529075698837], [1.79685828E12, 45.052779580358994]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968584E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 70.72727272727273, "minX": 1.0, "maxY": 624.7857142857143, "series": [{"data": [[32.0, 224.94117647058826], [33.0, 340.50000000000006], [34.0, 266.41935483870975], [35.0, 206.63888888888889], [36.0, 206.20588235294122], [37.0, 212.40000000000003], [38.0, 228.05555555555557], [39.0, 364.9], [40.0, 521.3181818181819], [41.0, 310.0238095238096], [42.0, 262.3684210526316], [43.0, 372.11764705882354], [44.0, 469.35714285714295], [45.0, 542.3636363636364], [46.0, 624.7857142857143], [47.0, 530.4444444444445], [48.0, 283.9142857142857], [49.0, 305.5172413793103], [3.0, 220.5], [50.0, 299.4307642064002], [7.0, 388.0], [8.0, 360.7692307692308], [9.0, 70.72727272727273], [10.0, 73.82352941176471], [11.0, 75.6451612903226], [12.0, 95.1304347826087], [13.0, 130.94444444444446], [14.0, 99.77419354838709], [15.0, 128.16666666666669], [16.0, 105.60714285714285], [1.0, 219.0], [17.0, 127.65384615384615], [18.0, 112.13333333333333], [19.0, 175.26315789473685], [20.0, 192.33333333333331], [21.0, 264.3636363636363], [22.0, 193.9714285714286], [23.0, 138.13888888888889], [24.0, 136.20000000000002], [25.0, 151.69999999999996], [26.0, 229.7619047619048], [27.0, 205.4516129032258], [28.0, 170.8529411764706], [29.0, 156.44736842105266], [30.0, 165.19444444444449], [31.0, 179.73529411764707]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.763884611436346, 294.8760394210057]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 13714.9, "minX": 1.79685828E12, "maxY": 45937.36666666667, "series": [{"data": [[1.79685834E12, 45937.36666666667], [1.7968584E12, 22608.416666666668], [1.79685828E12, 21327.0]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685834E12, 29542.066666666666], [1.7968584E12, 14539.633333333333], [1.79685828E12, 13714.9]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968584E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 272.5292797388291, "minX": 1.79685828E12, "maxY": 306.0374215877137, "series": [{"data": [[1.79685834E12, 300.69270937939234], [1.7968584E12, 272.5292797388291], [1.79685828E12, 306.0374215877137]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968584E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 272.52254641909815, "minX": 1.79685828E12, "maxY": 306.0110317975339, "series": [{"data": [[1.79685834E12, 300.6833701546512], [1.7968584E12, 272.52254641909815], [1.79685828E12, 306.0110317975339]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968584E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685828E12, "maxY": 2.321436296776974, "series": [{"data": [[1.79685834E12, 0.9286001205061294], [1.7968584E12, 0.0], [1.79685828E12, 2.321436296776974]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968584E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 27.0, "minX": 1.79685828E12, "maxY": 898.0, "series": [{"data": [[1.79685834E12, 898.0], [1.7968584E12, 646.0], [1.79685828E12, 833.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685834E12, 427.0], [1.7968584E12, 406.0], [1.79685828E12, 464.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685834E12, 609.0], [1.7968584E12, 542.0], [1.79685828E12, 630.7600000000002]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685834E12, 490.0499999999993], [1.7968584E12, 457.0], [1.79685828E12, 524.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685834E12, 180.0], [1.7968584E12, 157.0], [1.79685828E12, 27.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685834E12, 267.0], [1.7968584E12, 241.0], [1.79685828E12, 281.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968584E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 68.0, "minX": 5.0, "maxY": 562.0, "series": [{"data": [[5.0, 388.0], [89.0, 549.0], [91.0, 495.0], [92.0, 484.5], [99.0, 449.5], [96.0, 496.5], [102.0, 408.5], [103.0, 562.0], [106.0, 558.5], [109.0, 473.0], [110.0, 374.0], [114.0, 373.0], [113.0, 464.0], [117.0, 68.0], [119.0, 144.0], [122.0, 358.0], [124.0, 351.5], [125.0, 323.0], [130.0, 108.5], [134.0, 442.0], [128.0, 372.0], [131.0, 343.0], [139.0, 362.0], [138.0, 345.0], [142.0, 307.0], [141.0, 371.0], [144.0, 242.5], [145.0, 166.0], [148.0, 353.5], [150.0, 319.0], [149.0, 380.0], [159.0, 211.0], [158.0, 303.5], [156.0, 296.5], [157.0, 305.0], [153.0, 242.5], [154.0, 296.5], [152.0, 273.5], [162.0, 271.0], [166.0, 330.5], [163.0, 256.0], [167.0, 272.0], [173.0, 285.0], [169.0, 266.0], [175.0, 266.0], [171.0, 281.0], [172.0, 256.0], [170.0, 233.5], [174.0, 259.5], [181.0, 273.0], [182.0, 273.0], [179.0, 257.0], [183.0, 262.5], [180.0, 251.0], [176.0, 254.5], [190.0, 240.0], [188.0, 241.0], [186.0, 267.0], [187.0, 249.0], [184.0, 243.0], [191.0, 263.0], [185.0, 265.0], [195.0, 251.0], [198.0, 238.0], [194.0, 235.0], [193.0, 247.0], [192.0, 248.0], [197.0, 232.0], [204.0, 242.0], [200.0, 246.0], [203.0, 219.0], [208.0, 231.0], [214.0, 228.0], [213.0, 241.0], [217.0, 214.0], [223.0, 219.0], [224.0, 220.0], [227.0, 198.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 227.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 68.0, "minX": 5.0, "maxY": 562.0, "series": [{"data": [[5.0, 381.0], [89.0, 549.0], [91.0, 495.0], [92.0, 484.5], [99.0, 449.5], [96.0, 496.5], [102.0, 408.5], [103.0, 562.0], [106.0, 558.5], [109.0, 472.0], [110.0, 374.0], [114.0, 373.0], [113.0, 464.0], [117.0, 68.0], [119.0, 144.0], [122.0, 358.0], [124.0, 351.5], [125.0, 323.0], [130.0, 108.5], [134.0, 442.0], [128.0, 372.0], [131.0, 343.0], [139.0, 362.0], [138.0, 345.0], [142.0, 307.0], [141.0, 371.0], [144.0, 242.5], [145.0, 166.0], [148.0, 353.5], [150.0, 319.0], [149.0, 380.0], [159.0, 211.0], [158.0, 303.5], [156.0, 296.5], [157.0, 305.0], [153.0, 242.5], [154.0, 296.5], [152.0, 273.5], [162.0, 271.0], [166.0, 330.5], [163.0, 256.0], [167.0, 272.0], [173.0, 285.0], [169.0, 266.0], [175.0, 266.0], [171.0, 281.0], [172.0, 256.0], [170.0, 233.5], [174.0, 259.5], [181.0, 273.0], [182.0, 273.0], [179.0, 257.0], [183.0, 262.5], [180.0, 251.0], [176.0, 254.5], [190.0, 240.0], [188.0, 241.0], [186.0, 267.0], [187.0, 249.0], [184.0, 243.0], [191.0, 263.0], [185.0, 265.0], [195.0, 251.0], [198.0, 238.0], [194.0, 235.0], [193.0, 247.0], [192.0, 248.0], [197.0, 232.0], [204.0, 242.0], [200.0, 246.0], [203.0, 219.0], [208.0, 231.0], [214.0, 228.0], [213.0, 241.0], [217.0, 214.0], [223.0, 219.0], [224.0, 220.0], [227.0, 198.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 227.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 77.86666666666666, "minX": 1.79685828E12, "maxY": 165.98333333333332, "series": [{"data": [[1.79685834E12, 165.98333333333332], [1.7968584E12, 80.85], [1.79685828E12, 77.86666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968584E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 77.05, "minX": 1.79685828E12, "maxY": 165.96666666666667, "series": [{"data": [[1.79685834E12, 165.96666666666667], [1.7968584E12, 81.68333333333334], [1.79685828E12, 77.05]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968584E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 77.05, "minX": 1.79685828E12, "maxY": 165.96666666666667, "series": [{"data": [[1.79685834E12, 165.96666666666667], [1.7968584E12, 81.68333333333334], [1.79685828E12, 77.05]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968584E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 77.05, "minX": 1.79685828E12, "maxY": 165.96666666666667, "series": [{"data": [[1.79685834E12, 165.96666666666667], [1.7968584E12, 81.68333333333334], [1.79685828E12, 77.05]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968584E12, "title": "Total Transactions Per Second"}},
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

