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
        data: {"result": {"minY": 23.0, "minX": 0.0, "maxY": 865.0, "series": [{"data": [[0.0, 23.0], [0.1, 44.0], [0.2, 50.0], [0.3, 56.0], [0.4, 60.0], [0.5, 63.0], [0.6, 67.0], [0.7, 71.0], [0.8, 75.0], [0.9, 82.0], [1.0, 87.0], [1.1, 93.0], [1.2, 98.0], [1.3, 102.0], [1.4, 106.0], [1.5, 112.0], [1.6, 119.0], [1.7, 124.0], [1.8, 128.0], [1.9, 134.0], [2.0, 140.0], [2.1, 147.0], [2.2, 150.0], [2.3, 155.0], [2.4, 158.0], [2.5, 161.0], [2.6, 164.0], [2.7, 166.0], [2.8, 168.0], [2.9, 170.0], [3.0, 172.0], [3.1, 174.0], [3.2, 175.0], [3.3, 177.0], [3.4, 179.0], [3.5, 181.0], [3.6, 182.0], [3.7, 184.0], [3.8, 185.0], [3.9, 186.0], [4.0, 187.0], [4.1, 187.0], [4.2, 188.0], [4.3, 189.0], [4.4, 190.0], [4.5, 190.0], [4.6, 191.0], [4.7, 192.0], [4.8, 192.0], [4.9, 193.0], [5.0, 193.0], [5.1, 194.0], [5.2, 194.0], [5.3, 195.0], [5.4, 195.0], [5.5, 196.0], [5.6, 196.0], [5.7, 196.0], [5.8, 197.0], [5.9, 197.0], [6.0, 198.0], [6.1, 198.0], [6.2, 198.0], [6.3, 199.0], [6.4, 199.0], [6.5, 199.0], [6.6, 200.0], [6.7, 200.0], [6.8, 200.0], [6.9, 200.0], [7.0, 201.0], [7.1, 201.0], [7.2, 201.0], [7.3, 202.0], [7.4, 202.0], [7.5, 202.0], [7.6, 202.0], [7.7, 203.0], [7.8, 203.0], [7.9, 203.0], [8.0, 204.0], [8.1, 204.0], [8.2, 204.0], [8.3, 205.0], [8.4, 205.0], [8.5, 205.0], [8.6, 205.0], [8.7, 206.0], [8.8, 206.0], [8.9, 206.0], [9.0, 206.0], [9.1, 206.0], [9.2, 207.0], [9.3, 207.0], [9.4, 207.0], [9.5, 207.0], [9.6, 207.0], [9.7, 208.0], [9.8, 208.0], [9.9, 208.0], [10.0, 208.0], [10.1, 209.0], [10.2, 209.0], [10.3, 209.0], [10.4, 209.0], [10.5, 210.0], [10.6, 210.0], [10.7, 210.0], [10.8, 210.0], [10.9, 210.0], [11.0, 211.0], [11.1, 211.0], [11.2, 211.0], [11.3, 211.0], [11.4, 211.0], [11.5, 212.0], [11.6, 212.0], [11.7, 212.0], [11.8, 212.0], [11.9, 212.0], [12.0, 213.0], [12.1, 213.0], [12.2, 213.0], [12.3, 213.0], [12.4, 213.0], [12.5, 214.0], [12.6, 214.0], [12.7, 214.0], [12.8, 214.0], [12.9, 214.0], [13.0, 214.0], [13.1, 215.0], [13.2, 215.0], [13.3, 215.0], [13.4, 215.0], [13.5, 215.0], [13.6, 215.0], [13.7, 216.0], [13.8, 216.0], [13.9, 216.0], [14.0, 216.0], [14.1, 216.0], [14.2, 217.0], [14.3, 217.0], [14.4, 217.0], [14.5, 217.0], [14.6, 217.0], [14.7, 217.0], [14.8, 218.0], [14.9, 218.0], [15.0, 218.0], [15.1, 218.0], [15.2, 218.0], [15.3, 218.0], [15.4, 219.0], [15.5, 219.0], [15.6, 219.0], [15.7, 219.0], [15.8, 219.0], [15.9, 219.0], [16.0, 220.0], [16.1, 220.0], [16.2, 220.0], [16.3, 220.0], [16.4, 220.0], [16.5, 220.0], [16.6, 221.0], [16.7, 221.0], [16.8, 221.0], [16.9, 221.0], [17.0, 221.0], [17.1, 221.0], [17.2, 222.0], [17.3, 222.0], [17.4, 222.0], [17.5, 222.0], [17.6, 222.0], [17.7, 222.0], [17.8, 222.0], [17.9, 223.0], [18.0, 223.0], [18.1, 223.0], [18.2, 223.0], [18.3, 223.0], [18.4, 223.0], [18.5, 224.0], [18.6, 224.0], [18.7, 224.0], [18.8, 224.0], [18.9, 224.0], [19.0, 224.0], [19.1, 224.0], [19.2, 225.0], [19.3, 225.0], [19.4, 225.0], [19.5, 225.0], [19.6, 225.0], [19.7, 225.0], [19.8, 226.0], [19.9, 226.0], [20.0, 226.0], [20.1, 226.0], [20.2, 226.0], [20.3, 226.0], [20.4, 227.0], [20.5, 227.0], [20.6, 227.0], [20.7, 227.0], [20.8, 227.0], [20.9, 227.0], [21.0, 227.0], [21.1, 228.0], [21.2, 228.0], [21.3, 228.0], [21.4, 228.0], [21.5, 228.0], [21.6, 228.0], [21.7, 228.0], [21.8, 229.0], [21.9, 229.0], [22.0, 229.0], [22.1, 229.0], [22.2, 229.0], [22.3, 229.0], [22.4, 230.0], [22.5, 230.0], [22.6, 230.0], [22.7, 230.0], [22.8, 230.0], [22.9, 230.0], [23.0, 230.0], [23.1, 230.0], [23.2, 231.0], [23.3, 231.0], [23.4, 231.0], [23.5, 231.0], [23.6, 231.0], [23.7, 231.0], [23.8, 232.0], [23.9, 232.0], [24.0, 232.0], [24.1, 232.0], [24.2, 232.0], [24.3, 232.0], [24.4, 233.0], [24.5, 233.0], [24.6, 233.0], [24.7, 233.0], [24.8, 233.0], [24.9, 234.0], [25.0, 234.0], [25.1, 234.0], [25.2, 234.0], [25.3, 234.0], [25.4, 234.0], [25.5, 234.0], [25.6, 234.0], [25.7, 235.0], [25.8, 235.0], [25.9, 235.0], [26.0, 235.0], [26.1, 235.0], [26.2, 235.0], [26.3, 236.0], [26.4, 236.0], [26.5, 236.0], [26.6, 236.0], [26.7, 236.0], [26.8, 236.0], [26.9, 236.0], [27.0, 237.0], [27.1, 237.0], [27.2, 237.0], [27.3, 237.0], [27.4, 237.0], [27.5, 238.0], [27.6, 238.0], [27.7, 238.0], [27.8, 238.0], [27.9, 238.0], [28.0, 238.0], [28.1, 238.0], [28.2, 239.0], [28.3, 239.0], [28.4, 239.0], [28.5, 239.0], [28.6, 239.0], [28.7, 239.0], [28.8, 239.0], [28.9, 240.0], [29.0, 240.0], [29.1, 240.0], [29.2, 240.0], [29.3, 240.0], [29.4, 240.0], [29.5, 241.0], [29.6, 241.0], [29.7, 241.0], [29.8, 241.0], [29.9, 241.0], [30.0, 241.0], [30.1, 242.0], [30.2, 242.0], [30.3, 242.0], [30.4, 242.0], [30.5, 242.0], [30.6, 242.0], [30.7, 242.0], [30.8, 242.0], [30.9, 243.0], [31.0, 243.0], [31.1, 243.0], [31.2, 243.0], [31.3, 243.0], [31.4, 244.0], [31.5, 244.0], [31.6, 244.0], [31.7, 244.0], [31.8, 244.0], [31.9, 244.0], [32.0, 244.0], [32.1, 245.0], [32.2, 245.0], [32.3, 245.0], [32.4, 245.0], [32.5, 245.0], [32.6, 246.0], [32.7, 246.0], [32.8, 246.0], [32.9, 246.0], [33.0, 246.0], [33.1, 246.0], [33.2, 247.0], [33.3, 247.0], [33.4, 247.0], [33.5, 247.0], [33.6, 247.0], [33.7, 247.0], [33.8, 247.0], [33.9, 248.0], [34.0, 248.0], [34.1, 248.0], [34.2, 248.0], [34.3, 249.0], [34.4, 249.0], [34.5, 249.0], [34.6, 249.0], [34.7, 249.0], [34.8, 249.0], [34.9, 250.0], [35.0, 250.0], [35.1, 250.0], [35.2, 250.0], [35.3, 250.0], [35.4, 250.0], [35.5, 251.0], [35.6, 251.0], [35.7, 251.0], [35.8, 251.0], [35.9, 251.0], [36.0, 251.0], [36.1, 252.0], [36.2, 252.0], [36.3, 252.0], [36.4, 252.0], [36.5, 252.0], [36.6, 253.0], [36.7, 253.0], [36.8, 253.0], [36.9, 253.0], [37.0, 253.0], [37.1, 254.0], [37.2, 254.0], [37.3, 254.0], [37.4, 254.0], [37.5, 254.0], [37.6, 254.0], [37.7, 255.0], [37.8, 255.0], [37.9, 255.0], [38.0, 255.0], [38.1, 255.0], [38.2, 255.0], [38.3, 256.0], [38.4, 256.0], [38.5, 256.0], [38.6, 256.0], [38.7, 257.0], [38.8, 257.0], [38.9, 257.0], [39.0, 257.0], [39.1, 257.0], [39.2, 258.0], [39.3, 258.0], [39.4, 258.0], [39.5, 258.0], [39.6, 258.0], [39.7, 259.0], [39.8, 259.0], [39.9, 259.0], [40.0, 259.0], [40.1, 259.0], [40.2, 259.0], [40.3, 260.0], [40.4, 260.0], [40.5, 260.0], [40.6, 260.0], [40.7, 260.0], [40.8, 261.0], [40.9, 261.0], [41.0, 261.0], [41.1, 261.0], [41.2, 262.0], [41.3, 262.0], [41.4, 262.0], [41.5, 262.0], [41.6, 263.0], [41.7, 263.0], [41.8, 263.0], [41.9, 263.0], [42.0, 264.0], [42.1, 264.0], [42.2, 264.0], [42.3, 264.0], [42.4, 264.0], [42.5, 265.0], [42.6, 265.0], [42.7, 265.0], [42.8, 265.0], [42.9, 266.0], [43.0, 266.0], [43.1, 266.0], [43.2, 266.0], [43.3, 267.0], [43.4, 267.0], [43.5, 267.0], [43.6, 267.0], [43.7, 268.0], [43.8, 268.0], [43.9, 268.0], [44.0, 268.0], [44.1, 268.0], [44.2, 269.0], [44.3, 269.0], [44.4, 269.0], [44.5, 269.0], [44.6, 270.0], [44.7, 270.0], [44.8, 270.0], [44.9, 270.0], [45.0, 270.0], [45.1, 271.0], [45.2, 271.0], [45.3, 271.0], [45.4, 271.0], [45.5, 272.0], [45.6, 272.0], [45.7, 272.0], [45.8, 272.0], [45.9, 273.0], [46.0, 273.0], [46.1, 273.0], [46.2, 273.0], [46.3, 274.0], [46.4, 274.0], [46.5, 274.0], [46.6, 274.0], [46.7, 275.0], [46.8, 275.0], [46.9, 275.0], [47.0, 275.0], [47.1, 275.0], [47.2, 276.0], [47.3, 276.0], [47.4, 276.0], [47.5, 276.0], [47.6, 277.0], [47.7, 277.0], [47.8, 277.0], [47.9, 278.0], [48.0, 278.0], [48.1, 278.0], [48.2, 278.0], [48.3, 279.0], [48.4, 279.0], [48.5, 279.0], [48.6, 279.0], [48.7, 279.0], [48.8, 280.0], [48.9, 280.0], [49.0, 280.0], [49.1, 280.0], [49.2, 281.0], [49.3, 281.0], [49.4, 281.0], [49.5, 281.0], [49.6, 281.0], [49.7, 282.0], [49.8, 282.0], [49.9, 282.0], [50.0, 282.0], [50.1, 282.0], [50.2, 283.0], [50.3, 283.0], [50.4, 283.0], [50.5, 283.0], [50.6, 284.0], [50.7, 284.0], [50.8, 284.0], [50.9, 284.0], [51.0, 285.0], [51.1, 285.0], [51.2, 285.0], [51.3, 285.0], [51.4, 286.0], [51.5, 286.0], [51.6, 286.0], [51.7, 286.0], [51.8, 286.0], [51.9, 287.0], [52.0, 287.0], [52.1, 287.0], [52.2, 287.0], [52.3, 288.0], [52.4, 288.0], [52.5, 288.0], [52.6, 288.0], [52.7, 289.0], [52.8, 289.0], [52.9, 289.0], [53.0, 290.0], [53.1, 290.0], [53.2, 290.0], [53.3, 290.0], [53.4, 291.0], [53.5, 291.0], [53.6, 291.0], [53.7, 292.0], [53.8, 292.0], [53.9, 292.0], [54.0, 293.0], [54.1, 293.0], [54.2, 293.0], [54.3, 293.0], [54.4, 294.0], [54.5, 294.0], [54.6, 294.0], [54.7, 295.0], [54.8, 295.0], [54.9, 295.0], [55.0, 296.0], [55.1, 296.0], [55.2, 296.0], [55.3, 297.0], [55.4, 297.0], [55.5, 297.0], [55.6, 298.0], [55.7, 298.0], [55.8, 298.0], [55.9, 299.0], [56.0, 299.0], [56.1, 299.0], [56.2, 300.0], [56.3, 300.0], [56.4, 300.0], [56.5, 301.0], [56.6, 301.0], [56.7, 301.0], [56.8, 301.0], [56.9, 302.0], [57.0, 302.0], [57.1, 302.0], [57.2, 303.0], [57.3, 303.0], [57.4, 303.0], [57.5, 304.0], [57.6, 304.0], [57.7, 304.0], [57.8, 305.0], [57.9, 305.0], [58.0, 305.0], [58.1, 305.0], [58.2, 306.0], [58.3, 306.0], [58.4, 307.0], [58.5, 307.0], [58.6, 307.0], [58.7, 308.0], [58.8, 308.0], [58.9, 308.0], [59.0, 309.0], [59.1, 309.0], [59.2, 309.0], [59.3, 310.0], [59.4, 310.0], [59.5, 310.0], [59.6, 310.0], [59.7, 311.0], [59.8, 311.0], [59.9, 312.0], [60.0, 312.0], [60.1, 312.0], [60.2, 313.0], [60.3, 313.0], [60.4, 313.0], [60.5, 314.0], [60.6, 314.0], [60.7, 314.0], [60.8, 315.0], [60.9, 315.0], [61.0, 315.0], [61.1, 315.0], [61.2, 316.0], [61.3, 316.0], [61.4, 316.0], [61.5, 317.0], [61.6, 317.0], [61.7, 317.0], [61.8, 318.0], [61.9, 318.0], [62.0, 318.0], [62.1, 319.0], [62.2, 319.0], [62.3, 319.0], [62.4, 320.0], [62.5, 320.0], [62.6, 320.0], [62.7, 320.0], [62.8, 321.0], [62.9, 321.0], [63.0, 321.0], [63.1, 322.0], [63.2, 322.0], [63.3, 322.0], [63.4, 323.0], [63.5, 323.0], [63.6, 323.0], [63.7, 324.0], [63.8, 324.0], [63.9, 325.0], [64.0, 325.0], [64.1, 325.0], [64.2, 326.0], [64.3, 326.0], [64.4, 326.0], [64.5, 327.0], [64.6, 327.0], [64.7, 327.0], [64.8, 328.0], [64.9, 328.0], [65.0, 328.0], [65.1, 329.0], [65.2, 329.0], [65.3, 329.0], [65.4, 329.0], [65.5, 330.0], [65.6, 330.0], [65.7, 331.0], [65.8, 331.0], [65.9, 331.0], [66.0, 332.0], [66.1, 332.0], [66.2, 332.0], [66.3, 333.0], [66.4, 333.0], [66.5, 334.0], [66.6, 334.0], [66.7, 334.0], [66.8, 335.0], [66.9, 335.0], [67.0, 336.0], [67.1, 336.0], [67.2, 337.0], [67.3, 337.0], [67.4, 337.0], [67.5, 338.0], [67.6, 338.0], [67.7, 339.0], [67.8, 339.0], [67.9, 339.0], [68.0, 340.0], [68.1, 340.0], [68.2, 340.0], [68.3, 341.0], [68.4, 342.0], [68.5, 342.0], [68.6, 343.0], [68.7, 343.0], [68.8, 344.0], [68.9, 344.0], [69.0, 345.0], [69.1, 345.0], [69.2, 345.0], [69.3, 346.0], [69.4, 346.0], [69.5, 347.0], [69.6, 348.0], [69.7, 348.0], [69.8, 349.0], [69.9, 349.0], [70.0, 350.0], [70.1, 351.0], [70.2, 351.0], [70.3, 351.0], [70.4, 352.0], [70.5, 352.0], [70.6, 353.0], [70.7, 353.0], [70.8, 354.0], [70.9, 354.0], [71.0, 354.0], [71.1, 355.0], [71.2, 355.0], [71.3, 356.0], [71.4, 356.0], [71.5, 357.0], [71.6, 357.0], [71.7, 357.0], [71.8, 358.0], [71.9, 358.0], [72.0, 359.0], [72.1, 359.0], [72.2, 359.0], [72.3, 360.0], [72.4, 360.0], [72.5, 361.0], [72.6, 361.0], [72.7, 362.0], [72.8, 362.0], [72.9, 363.0], [73.0, 363.0], [73.1, 364.0], [73.2, 364.0], [73.3, 364.0], [73.4, 365.0], [73.5, 365.0], [73.6, 366.0], [73.7, 366.0], [73.8, 367.0], [73.9, 367.0], [74.0, 368.0], [74.1, 368.0], [74.2, 369.0], [74.3, 369.0], [74.4, 370.0], [74.5, 370.0], [74.6, 371.0], [74.7, 371.0], [74.8, 372.0], [74.9, 372.0], [75.0, 373.0], [75.1, 373.0], [75.2, 373.0], [75.3, 374.0], [75.4, 374.0], [75.5, 375.0], [75.6, 375.0], [75.7, 376.0], [75.8, 376.0], [75.9, 377.0], [76.0, 377.0], [76.1, 378.0], [76.2, 378.0], [76.3, 379.0], [76.4, 379.0], [76.5, 380.0], [76.6, 380.0], [76.7, 381.0], [76.8, 381.0], [76.9, 382.0], [77.0, 382.0], [77.1, 382.0], [77.2, 383.0], [77.3, 383.0], [77.4, 383.0], [77.5, 384.0], [77.6, 385.0], [77.7, 385.0], [77.8, 385.0], [77.9, 386.0], [78.0, 386.0], [78.1, 386.0], [78.2, 387.0], [78.3, 388.0], [78.4, 388.0], [78.5, 388.0], [78.6, 389.0], [78.7, 389.0], [78.8, 390.0], [78.9, 390.0], [79.0, 390.0], [79.1, 391.0], [79.2, 391.0], [79.3, 392.0], [79.4, 392.0], [79.5, 393.0], [79.6, 393.0], [79.7, 394.0], [79.8, 394.0], [79.9, 395.0], [80.0, 395.0], [80.1, 396.0], [80.2, 396.0], [80.3, 397.0], [80.4, 397.0], [80.5, 397.0], [80.6, 398.0], [80.7, 398.0], [80.8, 399.0], [80.9, 400.0], [81.0, 400.0], [81.1, 401.0], [81.2, 401.0], [81.3, 402.0], [81.4, 402.0], [81.5, 403.0], [81.6, 403.0], [81.7, 404.0], [81.8, 405.0], [81.9, 405.0], [82.0, 406.0], [82.1, 406.0], [82.2, 407.0], [82.3, 408.0], [82.4, 408.0], [82.5, 409.0], [82.6, 410.0], [82.7, 411.0], [82.8, 411.0], [82.9, 412.0], [83.0, 413.0], [83.1, 414.0], [83.2, 414.0], [83.3, 415.0], [83.4, 415.0], [83.5, 416.0], [83.6, 416.0], [83.7, 417.0], [83.8, 418.0], [83.9, 419.0], [84.0, 419.0], [84.1, 420.0], [84.2, 421.0], [84.3, 421.0], [84.4, 422.0], [84.5, 422.0], [84.6, 423.0], [84.7, 424.0], [84.8, 425.0], [84.9, 426.0], [85.0, 427.0], [85.1, 427.0], [85.2, 428.0], [85.3, 429.0], [85.4, 430.0], [85.5, 431.0], [85.6, 431.0], [85.7, 432.0], [85.8, 433.0], [85.9, 434.0], [86.0, 435.0], [86.1, 435.0], [86.2, 436.0], [86.3, 437.0], [86.4, 438.0], [86.5, 438.0], [86.6, 439.0], [86.7, 440.0], [86.8, 441.0], [86.9, 441.0], [87.0, 442.0], [87.1, 443.0], [87.2, 444.0], [87.3, 446.0], [87.4, 447.0], [87.5, 448.0], [87.6, 449.0], [87.7, 450.0], [87.8, 451.0], [87.9, 451.0], [88.0, 452.0], [88.1, 453.0], [88.2, 454.0], [88.3, 456.0], [88.4, 457.0], [88.5, 458.0], [88.6, 459.0], [88.7, 461.0], [88.8, 461.0], [88.9, 462.0], [89.0, 463.0], [89.1, 464.0], [89.2, 465.0], [89.3, 466.0], [89.4, 466.0], [89.5, 467.0], [89.6, 469.0], [89.7, 470.0], [89.8, 470.0], [89.9, 472.0], [90.0, 472.0], [90.1, 473.0], [90.2, 474.0], [90.3, 475.0], [90.4, 476.0], [90.5, 476.0], [90.6, 477.0], [90.7, 478.0], [90.8, 479.0], [90.9, 479.0], [91.0, 480.0], [91.1, 481.0], [91.2, 482.0], [91.3, 483.0], [91.4, 483.0], [91.5, 484.0], [91.6, 485.0], [91.7, 486.0], [91.8, 486.0], [91.9, 487.0], [92.0, 488.0], [92.1, 489.0], [92.2, 489.0], [92.3, 491.0], [92.4, 492.0], [92.5, 492.0], [92.6, 494.0], [92.7, 495.0], [92.8, 496.0], [92.9, 497.0], [93.0, 499.0], [93.1, 500.0], [93.2, 501.0], [93.3, 503.0], [93.4, 504.0], [93.5, 505.0], [93.6, 506.0], [93.7, 507.0], [93.8, 509.0], [93.9, 510.0], [94.0, 511.0], [94.1, 513.0], [94.2, 514.0], [94.3, 515.0], [94.4, 517.0], [94.5, 519.0], [94.6, 520.0], [94.7, 522.0], [94.8, 524.0], [94.9, 525.0], [95.0, 526.0], [95.1, 527.0], [95.2, 529.0], [95.3, 530.0], [95.4, 531.0], [95.5, 533.0], [95.6, 535.0], [95.7, 536.0], [95.8, 538.0], [95.9, 540.0], [96.0, 541.0], [96.1, 544.0], [96.2, 545.0], [96.3, 547.0], [96.4, 549.0], [96.5, 551.0], [96.6, 553.0], [96.7, 555.0], [96.8, 557.0], [96.9, 558.0], [97.0, 560.0], [97.1, 561.0], [97.2, 564.0], [97.3, 566.0], [97.4, 568.0], [97.5, 571.0], [97.6, 575.0], [97.7, 577.0], [97.8, 579.0], [97.9, 581.0], [98.0, 585.0], [98.1, 587.0], [98.2, 591.0], [98.3, 594.0], [98.4, 601.0], [98.5, 604.0], [98.6, 607.0], [98.7, 612.0], [98.8, 616.0], [98.9, 624.0], [99.0, 631.0], [99.1, 639.0], [99.2, 644.0], [99.3, 649.0], [99.4, 655.0], [99.5, 660.0], [99.6, 667.0], [99.7, 674.0], [99.8, 681.0], [99.9, 693.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 5.0, "minX": 0.0, "maxY": 9172.0, "series": [{"data": [[0.0, 231.0], [300.0, 4570.0], [600.0, 288.0], [700.0, 5.0], [100.0, 982.0], [400.0, 2252.0], [200.0, 9172.0], [800.0, 6.0], [500.0, 985.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1271.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 17220.0, "series": [{"data": [[0.0, 17220.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1271.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 44.11680981595085, "minX": 1.79685012E12, "maxY": 50.0, "series": [{"data": [[1.79685024E12, 49.755015197568376], [1.79685012E12, 44.11680981595085], [1.79685018E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685024E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 52.900000000000006, "minX": 1.0, "maxY": 462.8947368421052, "series": [{"data": [[32.0, 183.1315789473684], [33.0, 330.7142857142857], [34.0, 402.62499999999994], [35.0, 287.5], [36.0, 340.6190476190476], [37.0, 316.2580645161289], [38.0, 261.76190476190476], [39.0, 328.32258064516134], [40.0, 263.3939393939394], [41.0, 234.75675675675683], [42.0, 290.63636363636357], [43.0, 404.0], [44.0, 462.8947368421052], [45.0, 337.57142857142856], [46.0, 330.7083333333333], [47.0, 357.5357142857142], [48.0, 349.26086956521743], [49.0, 451.64705882352933], [3.0, 444.5], [50.0, 316.98564179448897], [7.0, 412.5], [8.0, 241.28571428571425], [9.0, 52.900000000000006], [10.0, 216.0], [11.0, 80.26470588235294], [12.0, 80.42857142857143], [13.0, 77.3076923076923], [14.0, 79.71875], [15.0, 130.03571428571428], [16.0, 143.04761904761904], [1.0, 435.0], [17.0, 199.83333333333334], [18.0, 158.75000000000003], [19.0, 117.92105263157896], [20.0, 125.78124999999999], [21.0, 155.12500000000003], [22.0, 132.1904761904762], [23.0, 256.33333333333337], [24.0, 231.71428571428572], [25.0, 187.32352941176472], [26.0, 162.17142857142863], [27.0, 170.9428571428571], [28.0, 154.9393939393939], [29.0, 222.64999999999998], [30.0, 296.1724137931034], [31.0, 187.3333333333334]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.638094207993184, 311.02996052133534]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 12089.166666666666, "minX": 1.79685012E12, "maxY": 43731.566666666666, "series": [{"data": [[1.79685024E12, 22762.283333333333], [1.79685012E12, 18795.9], [1.79685018E12, 43731.566666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685024E12, 14640.5], [1.79685012E12, 12089.166666666666], [1.79685018E12, 28126.966666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685024E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 292.5222085889577, "minX": 1.79685012E12, "maxY": 317.0958459979732, "series": [{"data": [[1.79685024E12, 317.0958459979732], [1.79685012E12, 292.5222085889577], [1.79685018E12, 315.8273388883027]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685024E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 292.49472392638, "minX": 1.79685012E12, "maxY": 317.0889564336376, "series": [{"data": [[1.79685024E12, 317.0889564336376], [1.79685012E12, 292.49472392638], [1.79685018E12, 315.81679147769376]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685024E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685012E12, "maxY": 2.5099386503067547, "series": [{"data": [[1.79685024E12, 0.0], [1.79685012E12, 2.5099386503067547], [1.79685018E12, 1.0410294272756042]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685024E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 23.0, "minX": 1.79685012E12, "maxY": 865.0, "series": [{"data": [[1.79685024E12, 653.0], [1.79685012E12, 865.0], [1.79685018E12, 848.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685024E12, 491.0], [1.79685012E12, 441.0], [1.79685018E12, 459.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685024E12, 588.6400000000003], [1.79685012E12, 663.0], [1.79685018E12, 636.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685024E12, 531.0], [1.79685012E12, 537.5999999999995], [1.79685018E12, 513.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685024E12, 170.0], [1.79685012E12, 23.0], [1.79685018E12, 157.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685024E12, 283.0], [1.79685012E12, 272.0], [1.79685018E12, 286.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685024E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 67.0, "minX": 49.0, "maxY": 643.0, "series": [{"data": [[49.0, 558.0], [57.0, 67.0], [94.0, 465.0], [97.0, 643.0], [101.0, 351.0], [103.0, 468.0], [106.0, 462.5], [107.0, 461.0], [104.0, 527.5], [109.0, 495.0], [110.0, 526.5], [113.0, 290.0], [119.0, 414.5], [118.0, 400.0], [116.0, 341.0], [117.0, 416.0], [123.0, 320.0], [121.0, 476.0], [125.0, 274.0], [124.0, 234.0], [126.0, 266.0], [127.0, 338.0], [135.0, 290.0], [132.0, 474.5], [130.0, 370.5], [133.0, 400.5], [137.0, 288.0], [142.0, 365.5], [141.0, 379.0], [143.0, 327.0], [136.0, 319.0], [140.0, 325.5], [149.0, 271.0], [148.0, 340.5], [147.0, 337.5], [144.0, 267.5], [146.0, 319.0], [150.0, 272.0], [145.0, 327.0], [153.0, 305.0], [155.0, 315.5], [157.0, 302.0], [156.0, 295.0], [159.0, 216.0], [164.0, 240.5], [165.0, 286.0], [160.0, 301.0], [167.0, 273.0], [163.0, 286.0], [161.0, 257.0], [166.0, 258.0], [162.0, 317.0], [173.0, 272.0], [169.0, 263.0], [172.0, 273.0], [168.0, 275.0], [175.0, 255.0], [174.0, 259.0], [180.0, 255.0], [177.0, 269.0], [176.0, 279.0], [181.0, 253.0], [184.0, 256.0], [185.0, 253.0], [191.0, 247.0], [189.0, 244.0], [186.0, 246.0], [187.0, 240.0], [194.0, 275.5], [195.0, 241.0], [199.0, 224.0], [207.0, 230.5], [201.0, 248.0], [202.0, 230.0], [206.0, 232.0], [210.0, 218.0], [209.0, 234.0], [216.0, 211.0], [222.0, 215.0], [225.0, 220.0], [227.0, 228.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 227.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 67.0, "minX": 49.0, "maxY": 643.0, "series": [{"data": [[49.0, 558.0], [57.0, 67.0], [94.0, 465.0], [97.0, 643.0], [101.0, 351.0], [103.0, 468.0], [106.0, 462.5], [107.0, 461.0], [104.0, 527.5], [109.0, 495.0], [110.0, 526.5], [113.0, 290.0], [119.0, 414.5], [118.0, 400.0], [116.0, 341.0], [117.0, 416.0], [123.0, 320.0], [121.0, 476.0], [125.0, 274.0], [124.0, 234.0], [126.0, 266.0], [127.0, 338.0], [135.0, 290.0], [132.0, 474.5], [130.0, 370.5], [133.0, 400.5], [137.0, 288.0], [142.0, 365.5], [141.0, 379.0], [143.0, 327.0], [136.0, 319.0], [140.0, 325.5], [149.0, 271.0], [148.0, 340.5], [147.0, 337.5], [144.0, 267.5], [146.0, 319.0], [150.0, 272.0], [145.0, 327.0], [153.0, 305.0], [155.0, 315.5], [157.0, 302.0], [156.0, 295.0], [159.0, 216.0], [164.0, 240.5], [165.0, 286.0], [160.0, 301.0], [167.0, 273.0], [163.0, 286.0], [161.0, 257.0], [166.0, 258.0], [162.0, 316.5], [173.0, 272.0], [169.0, 263.0], [172.0, 273.0], [168.0, 275.0], [175.0, 255.0], [174.0, 259.0], [180.0, 255.0], [177.0, 269.0], [176.0, 279.0], [181.0, 253.0], [184.0, 256.0], [185.0, 253.0], [191.0, 247.0], [189.0, 244.0], [186.0, 246.0], [187.0, 240.0], [194.0, 275.5], [195.0, 241.0], [199.0, 224.0], [207.0, 230.5], [201.0, 248.0], [202.0, 230.0], [206.0, 231.5], [210.0, 218.0], [209.0, 234.0], [216.0, 211.0], [222.0, 215.0], [225.0, 220.0], [227.0, 228.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 227.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 68.75, "minX": 1.79685012E12, "maxY": 158.01666666666668, "series": [{"data": [[1.79685024E12, 81.41666666666667], [1.79685012E12, 68.75], [1.79685018E12, 158.01666666666668]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685024E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 67.91666666666667, "minX": 1.79685012E12, "maxY": 158.01666666666668, "series": [{"data": [[1.79685024E12, 82.25], [1.79685012E12, 67.91666666666667], [1.79685018E12, 158.01666666666668]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685024E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 67.91666666666667, "minX": 1.79685012E12, "maxY": 158.01666666666668, "series": [{"data": [[1.79685024E12, 82.25], [1.79685012E12, 67.91666666666667], [1.79685018E12, 158.01666666666668]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685024E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 67.91666666666667, "minX": 1.79685012E12, "maxY": 158.01666666666668, "series": [{"data": [[1.79685024E12, 82.25], [1.79685012E12, 67.91666666666667], [1.79685018E12, 158.01666666666668]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685024E12, "title": "Total Transactions Per Second"}},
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

