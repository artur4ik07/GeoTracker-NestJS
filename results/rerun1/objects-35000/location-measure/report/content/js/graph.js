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
        data: {"result": {"minY": 22.0, "minX": 0.0, "maxY": 1169.0, "series": [{"data": [[0.0, 22.0], [0.1, 42.0], [0.2, 51.0], [0.3, 58.0], [0.4, 63.0], [0.5, 69.0], [0.6, 75.0], [0.7, 80.0], [0.8, 85.0], [0.9, 89.0], [1.0, 95.0], [1.1, 102.0], [1.2, 110.0], [1.3, 119.0], [1.4, 130.0], [1.5, 141.0], [1.6, 155.0], [1.7, 169.0], [1.8, 174.0], [1.9, 179.0], [2.0, 182.0], [2.1, 183.0], [2.2, 185.0], [2.3, 185.0], [2.4, 186.0], [2.5, 188.0], [2.6, 188.0], [2.7, 189.0], [2.8, 190.0], [2.9, 190.0], [3.0, 191.0], [3.1, 191.0], [3.2, 192.0], [3.3, 193.0], [3.4, 193.0], [3.5, 194.0], [3.6, 195.0], [3.7, 195.0], [3.8, 195.0], [3.9, 196.0], [4.0, 197.0], [4.1, 197.0], [4.2, 197.0], [4.3, 198.0], [4.4, 198.0], [4.5, 199.0], [4.6, 199.0], [4.7, 199.0], [4.8, 200.0], [4.9, 200.0], [5.0, 201.0], [5.1, 201.0], [5.2, 201.0], [5.3, 202.0], [5.4, 202.0], [5.5, 202.0], [5.6, 202.0], [5.7, 203.0], [5.8, 203.0], [5.9, 203.0], [6.0, 203.0], [6.1, 204.0], [6.2, 204.0], [6.3, 204.0], [6.4, 204.0], [6.5, 205.0], [6.6, 205.0], [6.7, 205.0], [6.8, 206.0], [6.9, 206.0], [7.0, 206.0], [7.1, 206.0], [7.2, 207.0], [7.3, 207.0], [7.4, 207.0], [7.5, 207.0], [7.6, 207.0], [7.7, 208.0], [7.8, 208.0], [7.9, 208.0], [8.0, 208.0], [8.1, 209.0], [8.2, 209.0], [8.3, 209.0], [8.4, 210.0], [8.5, 210.0], [8.6, 210.0], [8.7, 210.0], [8.8, 211.0], [8.9, 211.0], [9.0, 211.0], [9.1, 211.0], [9.2, 212.0], [9.3, 212.0], [9.4, 212.0], [9.5, 212.0], [9.6, 212.0], [9.7, 213.0], [9.8, 213.0], [9.9, 213.0], [10.0, 213.0], [10.1, 213.0], [10.2, 214.0], [10.3, 214.0], [10.4, 214.0], [10.5, 214.0], [10.6, 214.0], [10.7, 215.0], [10.8, 215.0], [10.9, 215.0], [11.0, 215.0], [11.1, 215.0], [11.2, 216.0], [11.3, 216.0], [11.4, 216.0], [11.5, 216.0], [11.6, 217.0], [11.7, 217.0], [11.8, 217.0], [11.9, 217.0], [12.0, 217.0], [12.1, 218.0], [12.2, 218.0], [12.3, 218.0], [12.4, 218.0], [12.5, 219.0], [12.6, 219.0], [12.7, 219.0], [12.8, 219.0], [12.9, 219.0], [13.0, 220.0], [13.1, 220.0], [13.2, 220.0], [13.3, 220.0], [13.4, 220.0], [13.5, 221.0], [13.6, 221.0], [13.7, 221.0], [13.8, 221.0], [13.9, 221.0], [14.0, 221.0], [14.1, 222.0], [14.2, 222.0], [14.3, 222.0], [14.4, 222.0], [14.5, 222.0], [14.6, 222.0], [14.7, 223.0], [14.8, 223.0], [14.9, 223.0], [15.0, 223.0], [15.1, 223.0], [15.2, 223.0], [15.3, 224.0], [15.4, 224.0], [15.5, 224.0], [15.6, 224.0], [15.7, 224.0], [15.8, 225.0], [15.9, 225.0], [16.0, 225.0], [16.1, 225.0], [16.2, 225.0], [16.3, 225.0], [16.4, 226.0], [16.5, 226.0], [16.6, 226.0], [16.7, 226.0], [16.8, 226.0], [16.9, 226.0], [17.0, 226.0], [17.1, 227.0], [17.2, 227.0], [17.3, 227.0], [17.4, 227.0], [17.5, 227.0], [17.6, 228.0], [17.7, 228.0], [17.8, 228.0], [17.9, 228.0], [18.0, 228.0], [18.1, 229.0], [18.2, 229.0], [18.3, 229.0], [18.4, 229.0], [18.5, 229.0], [18.6, 230.0], [18.7, 230.0], [18.8, 230.0], [18.9, 230.0], [19.0, 230.0], [19.1, 231.0], [19.2, 231.0], [19.3, 231.0], [19.4, 231.0], [19.5, 231.0], [19.6, 231.0], [19.7, 232.0], [19.8, 232.0], [19.9, 232.0], [20.0, 232.0], [20.1, 232.0], [20.2, 233.0], [20.3, 233.0], [20.4, 233.0], [20.5, 233.0], [20.6, 233.0], [20.7, 233.0], [20.8, 234.0], [20.9, 234.0], [21.0, 234.0], [21.1, 234.0], [21.2, 234.0], [21.3, 234.0], [21.4, 235.0], [21.5, 235.0], [21.6, 235.0], [21.7, 235.0], [21.8, 235.0], [21.9, 236.0], [22.0, 236.0], [22.1, 236.0], [22.2, 236.0], [22.3, 236.0], [22.4, 236.0], [22.5, 237.0], [22.6, 237.0], [22.7, 237.0], [22.8, 237.0], [22.9, 237.0], [23.0, 238.0], [23.1, 238.0], [23.2, 238.0], [23.3, 238.0], [23.4, 238.0], [23.5, 238.0], [23.6, 239.0], [23.7, 239.0], [23.8, 239.0], [23.9, 239.0], [24.0, 239.0], [24.1, 240.0], [24.2, 240.0], [24.3, 240.0], [24.4, 240.0], [24.5, 240.0], [24.6, 240.0], [24.7, 241.0], [24.8, 241.0], [24.9, 241.0], [25.0, 241.0], [25.1, 241.0], [25.2, 242.0], [25.3, 242.0], [25.4, 242.0], [25.5, 242.0], [25.6, 242.0], [25.7, 243.0], [25.8, 243.0], [25.9, 243.0], [26.0, 243.0], [26.1, 243.0], [26.2, 243.0], [26.3, 243.0], [26.4, 244.0], [26.5, 244.0], [26.6, 244.0], [26.7, 244.0], [26.8, 244.0], [26.9, 244.0], [27.0, 245.0], [27.1, 245.0], [27.2, 245.0], [27.3, 245.0], [27.4, 245.0], [27.5, 245.0], [27.6, 245.0], [27.7, 246.0], [27.8, 246.0], [27.9, 246.0], [28.0, 246.0], [28.1, 246.0], [28.2, 246.0], [28.3, 246.0], [28.4, 247.0], [28.5, 247.0], [28.6, 247.0], [28.7, 247.0], [28.8, 247.0], [28.9, 247.0], [29.0, 248.0], [29.1, 248.0], [29.2, 248.0], [29.3, 248.0], [29.4, 248.0], [29.5, 248.0], [29.6, 248.0], [29.7, 249.0], [29.8, 249.0], [29.9, 249.0], [30.0, 249.0], [30.1, 249.0], [30.2, 249.0], [30.3, 249.0], [30.4, 249.0], [30.5, 250.0], [30.6, 250.0], [30.7, 250.0], [30.8, 250.0], [30.9, 250.0], [31.0, 250.0], [31.1, 250.0], [31.2, 251.0], [31.3, 251.0], [31.4, 251.0], [31.5, 251.0], [31.6, 251.0], [31.7, 251.0], [31.8, 251.0], [31.9, 252.0], [32.0, 252.0], [32.1, 252.0], [32.2, 252.0], [32.3, 252.0], [32.4, 252.0], [32.5, 253.0], [32.6, 253.0], [32.7, 253.0], [32.8, 253.0], [32.9, 253.0], [33.0, 254.0], [33.1, 254.0], [33.2, 254.0], [33.3, 254.0], [33.4, 254.0], [33.5, 255.0], [33.6, 255.0], [33.7, 255.0], [33.8, 255.0], [33.9, 255.0], [34.0, 255.0], [34.1, 255.0], [34.2, 256.0], [34.3, 256.0], [34.4, 256.0], [34.5, 256.0], [34.6, 256.0], [34.7, 256.0], [34.8, 257.0], [34.9, 257.0], [35.0, 257.0], [35.1, 257.0], [35.2, 257.0], [35.3, 257.0], [35.4, 257.0], [35.5, 258.0], [35.6, 258.0], [35.7, 258.0], [35.8, 258.0], [35.9, 258.0], [36.0, 258.0], [36.1, 259.0], [36.2, 259.0], [36.3, 259.0], [36.4, 259.0], [36.5, 259.0], [36.6, 259.0], [36.7, 259.0], [36.8, 260.0], [36.9, 260.0], [37.0, 260.0], [37.1, 260.0], [37.2, 260.0], [37.3, 261.0], [37.4, 261.0], [37.5, 261.0], [37.6, 261.0], [37.7, 261.0], [37.8, 261.0], [37.9, 262.0], [38.0, 262.0], [38.1, 262.0], [38.2, 262.0], [38.3, 262.0], [38.4, 262.0], [38.5, 262.0], [38.6, 263.0], [38.7, 263.0], [38.8, 263.0], [38.9, 263.0], [39.0, 263.0], [39.1, 263.0], [39.2, 263.0], [39.3, 264.0], [39.4, 264.0], [39.5, 264.0], [39.6, 264.0], [39.7, 264.0], [39.8, 264.0], [39.9, 265.0], [40.0, 265.0], [40.1, 265.0], [40.2, 265.0], [40.3, 265.0], [40.4, 265.0], [40.5, 266.0], [40.6, 266.0], [40.7, 266.0], [40.8, 266.0], [40.9, 266.0], [41.0, 266.0], [41.1, 267.0], [41.2, 267.0], [41.3, 267.0], [41.4, 267.0], [41.5, 267.0], [41.6, 267.0], [41.7, 267.0], [41.8, 268.0], [41.9, 268.0], [42.0, 268.0], [42.1, 268.0], [42.2, 268.0], [42.3, 268.0], [42.4, 269.0], [42.5, 269.0], [42.6, 269.0], [42.7, 269.0], [42.8, 269.0], [42.9, 269.0], [43.0, 270.0], [43.1, 270.0], [43.2, 270.0], [43.3, 270.0], [43.4, 270.0], [43.5, 270.0], [43.6, 271.0], [43.7, 271.0], [43.8, 271.0], [43.9, 271.0], [44.0, 271.0], [44.1, 272.0], [44.2, 272.0], [44.3, 272.0], [44.4, 272.0], [44.5, 272.0], [44.6, 273.0], [44.7, 273.0], [44.8, 273.0], [44.9, 273.0], [45.0, 273.0], [45.1, 273.0], [45.2, 274.0], [45.3, 274.0], [45.4, 274.0], [45.5, 274.0], [45.6, 274.0], [45.7, 274.0], [45.8, 275.0], [45.9, 275.0], [46.0, 275.0], [46.1, 275.0], [46.2, 275.0], [46.3, 275.0], [46.4, 276.0], [46.5, 276.0], [46.6, 276.0], [46.7, 276.0], [46.8, 276.0], [46.9, 277.0], [47.0, 277.0], [47.1, 277.0], [47.2, 277.0], [47.3, 277.0], [47.4, 278.0], [47.5, 278.0], [47.6, 278.0], [47.7, 278.0], [47.8, 278.0], [47.9, 278.0], [48.0, 279.0], [48.1, 279.0], [48.2, 279.0], [48.3, 279.0], [48.4, 279.0], [48.5, 280.0], [48.6, 280.0], [48.7, 280.0], [48.8, 280.0], [48.9, 280.0], [49.0, 280.0], [49.1, 281.0], [49.2, 281.0], [49.3, 281.0], [49.4, 281.0], [49.5, 281.0], [49.6, 282.0], [49.7, 282.0], [49.8, 282.0], [49.9, 282.0], [50.0, 282.0], [50.1, 282.0], [50.2, 282.0], [50.3, 283.0], [50.4, 283.0], [50.5, 283.0], [50.6, 283.0], [50.7, 283.0], [50.8, 283.0], [50.9, 284.0], [51.0, 284.0], [51.1, 284.0], [51.2, 284.0], [51.3, 284.0], [51.4, 285.0], [51.5, 285.0], [51.6, 285.0], [51.7, 285.0], [51.8, 285.0], [51.9, 286.0], [52.0, 286.0], [52.1, 286.0], [52.2, 286.0], [52.3, 287.0], [52.4, 287.0], [52.5, 287.0], [52.6, 287.0], [52.7, 287.0], [52.8, 287.0], [52.9, 288.0], [53.0, 288.0], [53.1, 288.0], [53.2, 288.0], [53.3, 288.0], [53.4, 288.0], [53.5, 289.0], [53.6, 289.0], [53.7, 289.0], [53.8, 289.0], [53.9, 289.0], [54.0, 289.0], [54.1, 290.0], [54.2, 290.0], [54.3, 290.0], [54.4, 290.0], [54.5, 290.0], [54.6, 290.0], [54.7, 290.0], [54.8, 291.0], [54.9, 291.0], [55.0, 291.0], [55.1, 291.0], [55.2, 292.0], [55.3, 292.0], [55.4, 292.0], [55.5, 292.0], [55.6, 292.0], [55.7, 292.0], [55.8, 293.0], [55.9, 293.0], [56.0, 293.0], [56.1, 293.0], [56.2, 293.0], [56.3, 294.0], [56.4, 294.0], [56.5, 294.0], [56.6, 294.0], [56.7, 294.0], [56.8, 295.0], [56.9, 295.0], [57.0, 295.0], [57.1, 295.0], [57.2, 296.0], [57.3, 296.0], [57.4, 296.0], [57.5, 296.0], [57.6, 297.0], [57.7, 297.0], [57.8, 297.0], [57.9, 297.0], [58.0, 298.0], [58.1, 298.0], [58.2, 298.0], [58.3, 298.0], [58.4, 299.0], [58.5, 299.0], [58.6, 299.0], [58.7, 299.0], [58.8, 300.0], [58.9, 300.0], [59.0, 300.0], [59.1, 300.0], [59.2, 301.0], [59.3, 301.0], [59.4, 301.0], [59.5, 302.0], [59.6, 302.0], [59.7, 302.0], [59.8, 302.0], [59.9, 302.0], [60.0, 303.0], [60.1, 303.0], [60.2, 303.0], [60.3, 304.0], [60.4, 304.0], [60.5, 304.0], [60.6, 304.0], [60.7, 304.0], [60.8, 305.0], [60.9, 305.0], [61.0, 305.0], [61.1, 306.0], [61.2, 306.0], [61.3, 306.0], [61.4, 306.0], [61.5, 306.0], [61.6, 307.0], [61.7, 307.0], [61.8, 307.0], [61.9, 308.0], [62.0, 308.0], [62.1, 308.0], [62.2, 308.0], [62.3, 309.0], [62.4, 309.0], [62.5, 309.0], [62.6, 309.0], [62.7, 310.0], [62.8, 310.0], [62.9, 310.0], [63.0, 311.0], [63.1, 311.0], [63.2, 311.0], [63.3, 312.0], [63.4, 312.0], [63.5, 312.0], [63.6, 313.0], [63.7, 313.0], [63.8, 313.0], [63.9, 313.0], [64.0, 314.0], [64.1, 314.0], [64.2, 314.0], [64.3, 315.0], [64.4, 315.0], [64.5, 315.0], [64.6, 316.0], [64.7, 316.0], [64.8, 316.0], [64.9, 317.0], [65.0, 317.0], [65.1, 318.0], [65.2, 318.0], [65.3, 318.0], [65.4, 319.0], [65.5, 319.0], [65.6, 320.0], [65.7, 320.0], [65.8, 320.0], [65.9, 321.0], [66.0, 321.0], [66.1, 321.0], [66.2, 322.0], [66.3, 322.0], [66.4, 323.0], [66.5, 323.0], [66.6, 324.0], [66.7, 324.0], [66.8, 324.0], [66.9, 325.0], [67.0, 325.0], [67.1, 326.0], [67.2, 326.0], [67.3, 326.0], [67.4, 327.0], [67.5, 327.0], [67.6, 328.0], [67.7, 328.0], [67.8, 329.0], [67.9, 329.0], [68.0, 329.0], [68.1, 330.0], [68.2, 330.0], [68.3, 331.0], [68.4, 331.0], [68.5, 332.0], [68.6, 332.0], [68.7, 332.0], [68.8, 333.0], [68.9, 334.0], [69.0, 334.0], [69.1, 334.0], [69.2, 335.0], [69.3, 335.0], [69.4, 336.0], [69.5, 336.0], [69.6, 336.0], [69.7, 337.0], [69.8, 337.0], [69.9, 337.0], [70.0, 338.0], [70.1, 338.0], [70.2, 339.0], [70.3, 339.0], [70.4, 340.0], [70.5, 340.0], [70.6, 341.0], [70.7, 341.0], [70.8, 342.0], [70.9, 342.0], [71.0, 343.0], [71.1, 343.0], [71.2, 344.0], [71.3, 344.0], [71.4, 345.0], [71.5, 345.0], [71.6, 346.0], [71.7, 346.0], [71.8, 346.0], [71.9, 347.0], [72.0, 347.0], [72.1, 348.0], [72.2, 348.0], [72.3, 349.0], [72.4, 349.0], [72.5, 350.0], [72.6, 350.0], [72.7, 351.0], [72.8, 351.0], [72.9, 351.0], [73.0, 352.0], [73.1, 352.0], [73.2, 353.0], [73.3, 353.0], [73.4, 354.0], [73.5, 354.0], [73.6, 355.0], [73.7, 356.0], [73.8, 356.0], [73.9, 357.0], [74.0, 358.0], [74.1, 358.0], [74.2, 359.0], [74.3, 360.0], [74.4, 360.0], [74.5, 361.0], [74.6, 361.0], [74.7, 362.0], [74.8, 362.0], [74.9, 363.0], [75.0, 363.0], [75.1, 364.0], [75.2, 364.0], [75.3, 365.0], [75.4, 366.0], [75.5, 366.0], [75.6, 366.0], [75.7, 367.0], [75.8, 368.0], [75.9, 368.0], [76.0, 369.0], [76.1, 370.0], [76.2, 370.0], [76.3, 371.0], [76.4, 372.0], [76.5, 373.0], [76.6, 373.0], [76.7, 374.0], [76.8, 374.0], [76.9, 375.0], [77.0, 375.0], [77.1, 376.0], [77.2, 376.0], [77.3, 377.0], [77.4, 378.0], [77.5, 378.0], [77.6, 379.0], [77.7, 379.0], [77.8, 380.0], [77.9, 381.0], [78.0, 382.0], [78.1, 382.0], [78.2, 383.0], [78.3, 384.0], [78.4, 385.0], [78.5, 385.0], [78.6, 386.0], [78.7, 387.0], [78.8, 388.0], [78.9, 389.0], [79.0, 390.0], [79.1, 390.0], [79.2, 391.0], [79.3, 392.0], [79.4, 394.0], [79.5, 395.0], [79.6, 396.0], [79.7, 397.0], [79.8, 398.0], [79.9, 399.0], [80.0, 400.0], [80.1, 402.0], [80.2, 403.0], [80.3, 404.0], [80.4, 405.0], [80.5, 407.0], [80.6, 408.0], [80.7, 409.0], [80.8, 411.0], [80.9, 412.0], [81.0, 413.0], [81.1, 414.0], [81.2, 415.0], [81.3, 416.0], [81.4, 417.0], [81.5, 418.0], [81.6, 419.0], [81.7, 420.0], [81.8, 421.0], [81.9, 422.0], [82.0, 423.0], [82.1, 424.0], [82.2, 425.0], [82.3, 426.0], [82.4, 427.0], [82.5, 427.0], [82.6, 428.0], [82.7, 429.0], [82.8, 430.0], [82.9, 431.0], [83.0, 432.0], [83.1, 432.0], [83.2, 433.0], [83.3, 434.0], [83.4, 435.0], [83.5, 435.0], [83.6, 436.0], [83.7, 437.0], [83.8, 437.0], [83.9, 438.0], [84.0, 439.0], [84.1, 440.0], [84.2, 440.0], [84.3, 441.0], [84.4, 442.0], [84.5, 443.0], [84.6, 444.0], [84.7, 445.0], [84.8, 446.0], [84.9, 447.0], [85.0, 448.0], [85.1, 449.0], [85.2, 450.0], [85.3, 451.0], [85.4, 452.0], [85.5, 453.0], [85.6, 454.0], [85.7, 455.0], [85.8, 456.0], [85.9, 457.0], [86.0, 458.0], [86.1, 459.0], [86.2, 460.0], [86.3, 461.0], [86.4, 462.0], [86.5, 462.0], [86.6, 463.0], [86.7, 464.0], [86.8, 465.0], [86.9, 466.0], [87.0, 467.0], [87.1, 469.0], [87.2, 470.0], [87.3, 471.0], [87.4, 473.0], [87.5, 474.0], [87.6, 474.0], [87.7, 475.0], [87.8, 477.0], [87.9, 478.0], [88.0, 479.0], [88.1, 480.0], [88.2, 481.0], [88.3, 483.0], [88.4, 484.0], [88.5, 485.0], [88.6, 486.0], [88.7, 487.0], [88.8, 488.0], [88.9, 489.0], [89.0, 490.0], [89.1, 491.0], [89.2, 492.0], [89.3, 493.0], [89.4, 494.0], [89.5, 495.0], [89.6, 496.0], [89.7, 497.0], [89.8, 498.0], [89.9, 498.0], [90.0, 499.0], [90.1, 499.0], [90.2, 500.0], [90.3, 501.0], [90.4, 501.0], [90.5, 502.0], [90.6, 502.0], [90.7, 503.0], [90.8, 503.0], [90.9, 504.0], [91.0, 504.0], [91.1, 505.0], [91.2, 506.0], [91.3, 506.0], [91.4, 507.0], [91.5, 507.0], [91.6, 508.0], [91.7, 509.0], [91.8, 510.0], [91.9, 510.0], [92.0, 511.0], [92.1, 512.0], [92.2, 512.0], [92.3, 513.0], [92.4, 514.0], [92.5, 516.0], [92.6, 516.0], [92.7, 517.0], [92.8, 518.0], [92.9, 519.0], [93.0, 520.0], [93.1, 521.0], [93.2, 522.0], [93.3, 523.0], [93.4, 523.0], [93.5, 524.0], [93.6, 525.0], [93.7, 526.0], [93.8, 527.0], [93.9, 527.0], [94.0, 528.0], [94.1, 529.0], [94.2, 530.0], [94.3, 531.0], [94.4, 532.0], [94.5, 532.0], [94.6, 533.0], [94.7, 534.0], [94.8, 535.0], [94.9, 537.0], [95.0, 537.0], [95.1, 539.0], [95.2, 540.0], [95.3, 541.0], [95.4, 542.0], [95.5, 543.0], [95.6, 545.0], [95.7, 546.0], [95.8, 547.0], [95.9, 548.0], [96.0, 549.0], [96.1, 551.0], [96.2, 552.0], [96.3, 554.0], [96.4, 556.0], [96.5, 557.0], [96.6, 560.0], [96.7, 563.0], [96.8, 565.0], [96.9, 566.0], [97.0, 568.0], [97.1, 569.0], [97.2, 570.0], [97.3, 572.0], [97.4, 574.0], [97.5, 576.0], [97.6, 579.0], [97.7, 581.0], [97.8, 583.0], [97.9, 584.0], [98.0, 587.0], [98.1, 589.0], [98.2, 592.0], [98.3, 595.0], [98.4, 597.0], [98.5, 600.0], [98.6, 602.0], [98.7, 605.0], [98.8, 607.0], [98.9, 608.0], [99.0, 612.0], [99.1, 620.0], [99.2, 625.0], [99.3, 635.0], [99.4, 648.0], [99.5, 664.0], [99.6, 670.0], [99.7, 679.0], [99.8, 703.0], [99.9, 711.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 9848.0, "series": [{"data": [[0.0, 195.0], [1100.0, 1.0], [600.0, 239.0], [300.0, 3860.0], [700.0, 35.0], [100.0, 665.0], [400.0, 1855.0], [200.0, 9848.0], [800.0, 1.0], [500.0, 1524.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1772.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 16451.0, "series": [{"data": [[0.0, 16451.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1772.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 40.86717752235, "minX": 1.79685768E12, "maxY": 50.0, "series": [{"data": [[1.79685768E12, 40.86717752235], [1.79685774E12, 50.0], [1.7968578E12, 49.81292100428656]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968578E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 51.6, "minX": 1.0, "maxY": 389.6, "series": [{"data": [[2.0, 267.0], [3.0, 270.0], [4.0, 272.0], [6.0, 295.5], [7.0, 287.5], [8.0, 389.1111111111111], [9.0, 51.6], [10.0, 195.56249999999997], [11.0, 75.0], [12.0, 88.86666666666667], [13.0, 78.39999999999998], [14.0, 113.42307692307692], [15.0, 92.9705882352941], [16.0, 105.47826086956522], [17.0, 200.25000000000006], [18.0, 152.07692307692304], [19.0, 96.08333333333334], [20.0, 144.16000000000003], [21.0, 205.81250000000003], [22.0, 253.99999999999997], [23.0, 310.2666666666667], [24.0, 389.6], [25.0, 284.58823529411757], [26.0, 363.7333333333334], [27.0, 329.75], [28.0, 199.96774193548384], [29.0, 214.29629629629628], [30.0, 213.84], [31.0, 256.7586206896552], [32.0, 199.14285714285714], [33.0, 228.79999999999998], [34.0, 214.027027027027], [35.0, 203.03571428571428], [36.0, 269.76190476190476], [37.0, 358.9090909090909], [38.0, 287.030303030303], [39.0, 237.5], [40.0, 304.0], [41.0, 225.14285714285714], [42.0, 255.7419354838709], [43.0, 288.1612903225806], [44.0, 242.94871794871796], [45.0, 247.46875], [46.0, 272.4285714285715], [47.0, 251.75675675675674], [48.0, 275.72222222222223], [49.0, 298.51612903225805], [50.0, 321.87403463608615], [1.0, 264.0]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.75569335455191, 315.35071064039903]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 6968.7, "minX": 1.79685768E12, "maxY": 43095.4, "series": [{"data": [[1.79685768E12, 10836.15], [1.79685774E12, 43095.4], [1.7968578E12, 30132.733333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685768E12, 6968.7], [1.79685774E12, 27714.6], [1.7968578E12, 19378.266666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968578E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 295.12132822477685, "minX": 1.79685768E12, "maxY": 320.29447655748066, "series": [{"data": [[1.79685768E12, 295.12132822477685], [1.79685774E12, 320.29447655748066], [1.7968578E12, 315.55496019595864]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968578E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 295.09323116219696, "minX": 1.79685768E12, "maxY": 320.28184542924447, "series": [{"data": [[1.79685768E12, 295.09323116219696], [1.79685774E12, 320.28184542924447], [1.7968578E12, 315.5509797917945]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968578E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685768E12, "maxY": 4.384844614729669, "series": [{"data": [[1.79685768E12, 4.384844614729669], [1.79685774E12, 0.9053735816741619], [1.7968578E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968578E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 22.0, "minX": 1.79685768E12, "maxY": 1169.0, "series": [{"data": [[1.79685768E12, 1169.0], [1.79685774E12, 728.0], [1.7968578E12, 713.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685768E12, 480.0], [1.79685774E12, 500.0], [1.7968578E12, 502.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685768E12, 606.5], [1.79685774E12, 610.0], [1.7968578E12, 621.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685768E12, 526.0], [1.79685774E12, 539.0], [1.7968578E12, 540.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685768E12, 22.0], [1.79685774E12, 168.0], [1.7968578E12, 177.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685768E12, 287.0], [1.79685774E12, 286.0], [1.7968578E12, 272.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968578E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 85.0, "minX": 47.0, "maxY": 665.0, "series": [{"data": [[47.0, 240.0], [54.0, 85.0], [73.0, 284.0], [75.0, 532.0], [79.0, 574.0], [82.0, 589.0], [89.0, 564.0], [92.0, 555.0], [95.0, 532.0], [93.0, 665.0], [96.0, 506.0], [98.0, 491.0], [97.0, 528.5], [103.0, 480.5], [101.0, 467.0], [111.0, 365.5], [110.0, 511.0], [114.0, 422.5], [118.0, 125.0], [117.0, 517.0], [121.0, 389.0], [124.0, 446.0], [127.0, 464.0], [125.0, 431.0], [132.0, 295.0], [134.0, 331.0], [143.0, 275.0], [138.0, 399.5], [142.0, 352.0], [139.0, 303.5], [141.0, 287.0], [137.0, 372.5], [140.0, 383.0], [149.0, 213.0], [148.0, 308.5], [150.0, 335.5], [146.0, 465.5], [145.0, 312.0], [156.0, 256.0], [157.0, 317.0], [155.0, 323.0], [152.0, 272.0], [153.0, 305.5], [161.0, 279.0], [166.0, 302.0], [164.0, 306.0], [160.0, 305.5], [167.0, 275.0], [162.0, 331.5], [163.0, 345.0], [172.0, 290.5], [171.0, 286.0], [168.0, 317.5], [175.0, 270.0], [169.0, 283.5], [183.0, 286.0], [181.0, 275.0], [177.0, 293.0], [180.0, 244.0], [178.0, 255.5], [189.0, 268.0], [186.0, 286.5], [188.0, 270.0], [190.0, 257.0], [185.0, 265.0], [187.0, 297.0], [194.0, 264.0], [195.0, 254.0], [197.0, 245.0], [198.0, 246.0], [199.0, 256.0], [193.0, 243.0], [201.0, 244.0], [206.0, 241.0], [204.0, 224.0], [203.0, 243.0], [202.0, 240.0], [212.0, 231.0], [211.0, 242.0], [214.0, 234.5], [210.0, 233.5], [213.0, 226.0], [217.0, 230.0], [221.0, 216.0], [226.0, 216.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 226.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 85.0, "minX": 47.0, "maxY": 665.0, "series": [{"data": [[47.0, 240.0], [54.0, 85.0], [73.0, 284.0], [75.0, 532.0], [79.0, 574.0], [82.0, 589.0], [89.0, 564.0], [92.0, 555.0], [95.0, 532.0], [93.0, 665.0], [96.0, 506.0], [98.0, 491.0], [97.0, 528.5], [103.0, 480.5], [101.0, 467.0], [111.0, 365.5], [110.0, 511.0], [114.0, 422.5], [118.0, 125.0], [117.0, 517.0], [121.0, 389.0], [124.0, 446.0], [127.0, 464.0], [125.0, 431.0], [132.0, 295.0], [134.0, 331.0], [143.0, 275.0], [138.0, 399.5], [142.0, 352.0], [139.0, 303.5], [141.0, 287.0], [137.0, 372.5], [140.0, 383.0], [149.0, 212.0], [148.0, 308.5], [150.0, 335.5], [146.0, 465.5], [145.0, 312.0], [156.0, 256.0], [157.0, 317.0], [155.0, 323.0], [152.0, 272.0], [153.0, 305.5], [161.0, 279.0], [166.0, 302.0], [164.0, 306.0], [160.0, 305.5], [167.0, 275.0], [162.0, 331.5], [163.0, 345.0], [172.0, 290.5], [171.0, 286.0], [168.0, 317.5], [175.0, 270.0], [169.0, 283.5], [183.0, 286.0], [181.0, 275.0], [177.0, 293.0], [180.0, 244.0], [178.0, 255.5], [189.0, 268.0], [186.0, 286.5], [188.0, 270.0], [190.0, 257.0], [185.0, 265.0], [187.0, 297.0], [194.0, 264.0], [195.0, 254.0], [197.0, 245.0], [198.0, 246.0], [199.0, 256.0], [193.0, 243.0], [201.0, 244.0], [206.0, 241.0], [204.0, 224.0], [203.0, 243.0], [202.0, 240.0], [212.0, 231.0], [211.0, 242.0], [214.0, 234.5], [210.0, 233.5], [213.0, 226.0], [217.0, 230.0], [221.0, 216.0], [226.0, 216.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 226.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 39.983333333333334, "minX": 1.79685768E12, "maxY": 155.68333333333334, "series": [{"data": [[1.79685768E12, 39.983333333333334], [1.79685774E12, 155.68333333333334], [1.7968578E12, 108.05]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968578E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 39.15, "minX": 1.79685768E12, "maxY": 155.7, "series": [{"data": [[1.79685768E12, 39.15], [1.79685774E12, 155.7], [1.7968578E12, 108.86666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968578E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 39.15, "minX": 1.79685768E12, "maxY": 155.7, "series": [{"data": [[1.79685768E12, 39.15], [1.79685774E12, 155.7], [1.7968578E12, 108.86666666666666]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968578E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 39.15, "minX": 1.79685768E12, "maxY": 155.7, "series": [{"data": [[1.79685768E12, 39.15], [1.79685774E12, 155.7], [1.7968578E12, 108.86666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968578E12, "title": "Total Transactions Per Second"}},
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

