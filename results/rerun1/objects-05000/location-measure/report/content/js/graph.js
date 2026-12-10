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
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 843.0, "series": [{"data": [[0.0, 24.0], [0.1, 42.0], [0.2, 46.0], [0.3, 50.0], [0.4, 54.0], [0.5, 58.0], [0.6, 61.0], [0.7, 66.0], [0.8, 70.0], [0.9, 75.0], [1.0, 77.0], [1.1, 81.0], [1.2, 85.0], [1.3, 89.0], [1.4, 95.0], [1.5, 101.0], [1.6, 106.0], [1.7, 110.0], [1.8, 114.0], [1.9, 118.0], [2.0, 122.0], [2.1, 126.0], [2.2, 132.0], [2.3, 138.0], [2.4, 146.0], [2.5, 153.0], [2.6, 158.0], [2.7, 162.0], [2.8, 166.0], [2.9, 168.0], [3.0, 170.0], [3.1, 172.0], [3.2, 175.0], [3.3, 177.0], [3.4, 180.0], [3.5, 182.0], [3.6, 183.0], [3.7, 184.0], [3.8, 185.0], [3.9, 186.0], [4.0, 187.0], [4.1, 188.0], [4.2, 189.0], [4.3, 189.0], [4.4, 190.0], [4.5, 191.0], [4.6, 191.0], [4.7, 192.0], [4.8, 192.0], [4.9, 193.0], [5.0, 194.0], [5.1, 194.0], [5.2, 195.0], [5.3, 196.0], [5.4, 196.0], [5.5, 197.0], [5.6, 197.0], [5.7, 198.0], [5.8, 198.0], [5.9, 198.0], [6.0, 199.0], [6.1, 199.0], [6.2, 200.0], [6.3, 200.0], [6.4, 201.0], [6.5, 201.0], [6.6, 201.0], [6.7, 202.0], [6.8, 202.0], [6.9, 202.0], [7.0, 203.0], [7.1, 203.0], [7.2, 203.0], [7.3, 204.0], [7.4, 204.0], [7.5, 204.0], [7.6, 205.0], [7.7, 205.0], [7.8, 205.0], [7.9, 206.0], [8.0, 206.0], [8.1, 206.0], [8.2, 206.0], [8.3, 207.0], [8.4, 207.0], [8.5, 207.0], [8.6, 208.0], [8.7, 208.0], [8.8, 208.0], [8.9, 208.0], [9.0, 209.0], [9.1, 209.0], [9.2, 209.0], [9.3, 209.0], [9.4, 210.0], [9.5, 210.0], [9.6, 210.0], [9.7, 210.0], [9.8, 210.0], [9.9, 211.0], [10.0, 211.0], [10.1, 211.0], [10.2, 212.0], [10.3, 212.0], [10.4, 212.0], [10.5, 212.0], [10.6, 212.0], [10.7, 213.0], [10.8, 213.0], [10.9, 213.0], [11.0, 214.0], [11.1, 214.0], [11.2, 214.0], [11.3, 214.0], [11.4, 214.0], [11.5, 215.0], [11.6, 215.0], [11.7, 215.0], [11.8, 215.0], [11.9, 215.0], [12.0, 216.0], [12.1, 216.0], [12.2, 216.0], [12.3, 216.0], [12.4, 216.0], [12.5, 217.0], [12.6, 217.0], [12.7, 217.0], [12.8, 217.0], [12.9, 218.0], [13.0, 218.0], [13.1, 218.0], [13.2, 218.0], [13.3, 218.0], [13.4, 219.0], [13.5, 219.0], [13.6, 219.0], [13.7, 219.0], [13.8, 219.0], [13.9, 219.0], [14.0, 220.0], [14.1, 220.0], [14.2, 220.0], [14.3, 220.0], [14.4, 220.0], [14.5, 221.0], [14.6, 221.0], [14.7, 221.0], [14.8, 221.0], [14.9, 221.0], [15.0, 222.0], [15.1, 222.0], [15.2, 222.0], [15.3, 222.0], [15.4, 222.0], [15.5, 223.0], [15.6, 223.0], [15.7, 223.0], [15.8, 223.0], [15.9, 223.0], [16.0, 223.0], [16.1, 224.0], [16.2, 224.0], [16.3, 224.0], [16.4, 224.0], [16.5, 224.0], [16.6, 225.0], [16.7, 225.0], [16.8, 225.0], [16.9, 225.0], [17.0, 225.0], [17.1, 225.0], [17.2, 225.0], [17.3, 226.0], [17.4, 226.0], [17.5, 226.0], [17.6, 226.0], [17.7, 226.0], [17.8, 226.0], [17.9, 227.0], [18.0, 227.0], [18.1, 227.0], [18.2, 227.0], [18.3, 227.0], [18.4, 227.0], [18.5, 227.0], [18.6, 228.0], [18.7, 228.0], [18.8, 228.0], [18.9, 228.0], [19.0, 228.0], [19.1, 228.0], [19.2, 229.0], [19.3, 229.0], [19.4, 229.0], [19.5, 229.0], [19.6, 229.0], [19.7, 229.0], [19.8, 229.0], [19.9, 230.0], [20.0, 230.0], [20.1, 230.0], [20.2, 230.0], [20.3, 230.0], [20.4, 230.0], [20.5, 231.0], [20.6, 231.0], [20.7, 231.0], [20.8, 231.0], [20.9, 231.0], [21.0, 231.0], [21.1, 231.0], [21.2, 232.0], [21.3, 232.0], [21.4, 232.0], [21.5, 232.0], [21.6, 232.0], [21.7, 233.0], [21.8, 233.0], [21.9, 233.0], [22.0, 233.0], [22.1, 233.0], [22.2, 233.0], [22.3, 234.0], [22.4, 234.0], [22.5, 234.0], [22.6, 234.0], [22.7, 234.0], [22.8, 234.0], [22.9, 234.0], [23.0, 235.0], [23.1, 235.0], [23.2, 235.0], [23.3, 235.0], [23.4, 235.0], [23.5, 235.0], [23.6, 235.0], [23.7, 236.0], [23.8, 236.0], [23.9, 236.0], [24.0, 236.0], [24.1, 236.0], [24.2, 236.0], [24.3, 237.0], [24.4, 237.0], [24.5, 237.0], [24.6, 237.0], [24.7, 237.0], [24.8, 237.0], [24.9, 237.0], [25.0, 238.0], [25.1, 238.0], [25.2, 238.0], [25.3, 238.0], [25.4, 238.0], [25.5, 238.0], [25.6, 238.0], [25.7, 239.0], [25.8, 239.0], [25.9, 239.0], [26.0, 239.0], [26.1, 239.0], [26.2, 239.0], [26.3, 239.0], [26.4, 240.0], [26.5, 240.0], [26.6, 240.0], [26.7, 240.0], [26.8, 240.0], [26.9, 240.0], [27.0, 240.0], [27.1, 240.0], [27.2, 241.0], [27.3, 241.0], [27.4, 241.0], [27.5, 241.0], [27.6, 241.0], [27.7, 241.0], [27.8, 242.0], [27.9, 242.0], [28.0, 242.0], [28.1, 242.0], [28.2, 242.0], [28.3, 242.0], [28.4, 243.0], [28.5, 243.0], [28.6, 243.0], [28.7, 243.0], [28.8, 243.0], [28.9, 243.0], [29.0, 243.0], [29.1, 244.0], [29.2, 244.0], [29.3, 244.0], [29.4, 244.0], [29.5, 244.0], [29.6, 245.0], [29.7, 245.0], [29.8, 245.0], [29.9, 245.0], [30.0, 245.0], [30.1, 245.0], [30.2, 246.0], [30.3, 246.0], [30.4, 246.0], [30.5, 246.0], [30.6, 246.0], [30.7, 246.0], [30.8, 246.0], [30.9, 247.0], [31.0, 247.0], [31.1, 247.0], [31.2, 247.0], [31.3, 247.0], [31.4, 247.0], [31.5, 247.0], [31.6, 248.0], [31.7, 248.0], [31.8, 248.0], [31.9, 248.0], [32.0, 248.0], [32.1, 248.0], [32.2, 248.0], [32.3, 249.0], [32.4, 249.0], [32.5, 249.0], [32.6, 249.0], [32.7, 249.0], [32.8, 249.0], [32.9, 250.0], [33.0, 250.0], [33.1, 250.0], [33.2, 250.0], [33.3, 250.0], [33.4, 250.0], [33.5, 250.0], [33.6, 251.0], [33.7, 251.0], [33.8, 251.0], [33.9, 251.0], [34.0, 252.0], [34.1, 252.0], [34.2, 252.0], [34.3, 252.0], [34.4, 252.0], [34.5, 253.0], [34.6, 253.0], [34.7, 253.0], [34.8, 253.0], [34.9, 253.0], [35.0, 254.0], [35.1, 254.0], [35.2, 254.0], [35.3, 254.0], [35.4, 254.0], [35.5, 254.0], [35.6, 255.0], [35.7, 255.0], [35.8, 255.0], [35.9, 255.0], [36.0, 255.0], [36.1, 256.0], [36.2, 256.0], [36.3, 256.0], [36.4, 256.0], [36.5, 256.0], [36.6, 256.0], [36.7, 257.0], [36.8, 257.0], [36.9, 257.0], [37.0, 257.0], [37.1, 257.0], [37.2, 258.0], [37.3, 258.0], [37.4, 258.0], [37.5, 258.0], [37.6, 258.0], [37.7, 258.0], [37.8, 259.0], [37.9, 259.0], [38.0, 259.0], [38.1, 259.0], [38.2, 259.0], [38.3, 260.0], [38.4, 260.0], [38.5, 260.0], [38.6, 260.0], [38.7, 260.0], [38.8, 260.0], [38.9, 260.0], [39.0, 261.0], [39.1, 261.0], [39.2, 261.0], [39.3, 261.0], [39.4, 261.0], [39.5, 261.0], [39.6, 262.0], [39.7, 262.0], [39.8, 262.0], [39.9, 262.0], [40.0, 262.0], [40.1, 263.0], [40.2, 263.0], [40.3, 263.0], [40.4, 263.0], [40.5, 263.0], [40.6, 263.0], [40.7, 264.0], [40.8, 264.0], [40.9, 264.0], [41.0, 264.0], [41.1, 264.0], [41.2, 264.0], [41.3, 265.0], [41.4, 265.0], [41.5, 265.0], [41.6, 265.0], [41.7, 265.0], [41.8, 266.0], [41.9, 266.0], [42.0, 266.0], [42.1, 266.0], [42.2, 266.0], [42.3, 267.0], [42.4, 267.0], [42.5, 267.0], [42.6, 267.0], [42.7, 267.0], [42.8, 268.0], [42.9, 268.0], [43.0, 268.0], [43.1, 268.0], [43.2, 268.0], [43.3, 268.0], [43.4, 269.0], [43.5, 269.0], [43.6, 269.0], [43.7, 269.0], [43.8, 269.0], [43.9, 270.0], [44.0, 270.0], [44.1, 270.0], [44.2, 270.0], [44.3, 270.0], [44.4, 271.0], [44.5, 271.0], [44.6, 271.0], [44.7, 271.0], [44.8, 271.0], [44.9, 272.0], [45.0, 272.0], [45.1, 272.0], [45.2, 272.0], [45.3, 273.0], [45.4, 273.0], [45.5, 273.0], [45.6, 273.0], [45.7, 273.0], [45.8, 274.0], [45.9, 274.0], [46.0, 274.0], [46.1, 274.0], [46.2, 274.0], [46.3, 275.0], [46.4, 275.0], [46.5, 275.0], [46.6, 275.0], [46.7, 275.0], [46.8, 276.0], [46.9, 276.0], [47.0, 276.0], [47.1, 276.0], [47.2, 276.0], [47.3, 277.0], [47.4, 277.0], [47.5, 277.0], [47.6, 277.0], [47.7, 277.0], [47.8, 278.0], [47.9, 278.0], [48.0, 278.0], [48.1, 278.0], [48.2, 278.0], [48.3, 278.0], [48.4, 279.0], [48.5, 279.0], [48.6, 279.0], [48.7, 279.0], [48.8, 279.0], [48.9, 279.0], [49.0, 280.0], [49.1, 280.0], [49.2, 280.0], [49.3, 280.0], [49.4, 281.0], [49.5, 281.0], [49.6, 281.0], [49.7, 281.0], [49.8, 281.0], [49.9, 281.0], [50.0, 282.0], [50.1, 282.0], [50.2, 282.0], [50.3, 282.0], [50.4, 282.0], [50.5, 283.0], [50.6, 283.0], [50.7, 283.0], [50.8, 283.0], [50.9, 283.0], [51.0, 284.0], [51.1, 284.0], [51.2, 284.0], [51.3, 284.0], [51.4, 285.0], [51.5, 285.0], [51.6, 285.0], [51.7, 285.0], [51.8, 286.0], [51.9, 286.0], [52.0, 286.0], [52.1, 286.0], [52.2, 286.0], [52.3, 287.0], [52.4, 287.0], [52.5, 287.0], [52.6, 287.0], [52.7, 288.0], [52.8, 288.0], [52.9, 288.0], [53.0, 289.0], [53.1, 289.0], [53.2, 289.0], [53.3, 289.0], [53.4, 290.0], [53.5, 290.0], [53.6, 290.0], [53.7, 290.0], [53.8, 291.0], [53.9, 291.0], [54.0, 291.0], [54.1, 292.0], [54.2, 292.0], [54.3, 292.0], [54.4, 293.0], [54.5, 293.0], [54.6, 293.0], [54.7, 294.0], [54.8, 294.0], [54.9, 294.0], [55.0, 294.0], [55.1, 295.0], [55.2, 295.0], [55.3, 296.0], [55.4, 296.0], [55.5, 296.0], [55.6, 297.0], [55.7, 297.0], [55.8, 298.0], [55.9, 298.0], [56.0, 299.0], [56.1, 299.0], [56.2, 300.0], [56.3, 300.0], [56.4, 301.0], [56.5, 301.0], [56.6, 302.0], [56.7, 302.0], [56.8, 303.0], [56.9, 303.0], [57.0, 303.0], [57.1, 304.0], [57.2, 305.0], [57.3, 305.0], [57.4, 305.0], [57.5, 306.0], [57.6, 306.0], [57.7, 307.0], [57.8, 307.0], [57.9, 308.0], [58.0, 308.0], [58.1, 309.0], [58.2, 310.0], [58.3, 310.0], [58.4, 311.0], [58.5, 311.0], [58.6, 312.0], [58.7, 312.0], [58.8, 313.0], [58.9, 313.0], [59.0, 314.0], [59.1, 314.0], [59.2, 315.0], [59.3, 315.0], [59.4, 316.0], [59.5, 316.0], [59.6, 317.0], [59.7, 317.0], [59.8, 318.0], [59.9, 318.0], [60.0, 319.0], [60.1, 320.0], [60.2, 320.0], [60.3, 321.0], [60.4, 321.0], [60.5, 322.0], [60.6, 323.0], [60.7, 323.0], [60.8, 323.0], [60.9, 324.0], [61.0, 325.0], [61.1, 325.0], [61.2, 325.0], [61.3, 326.0], [61.4, 326.0], [61.5, 327.0], [61.6, 327.0], [61.7, 328.0], [61.8, 328.0], [61.9, 329.0], [62.0, 329.0], [62.1, 329.0], [62.2, 330.0], [62.3, 330.0], [62.4, 331.0], [62.5, 331.0], [62.6, 332.0], [62.7, 332.0], [62.8, 333.0], [62.9, 333.0], [63.0, 334.0], [63.1, 334.0], [63.2, 334.0], [63.3, 335.0], [63.4, 335.0], [63.5, 336.0], [63.6, 337.0], [63.7, 337.0], [63.8, 338.0], [63.9, 338.0], [64.0, 339.0], [64.1, 340.0], [64.2, 340.0], [64.3, 341.0], [64.4, 341.0], [64.5, 342.0], [64.6, 343.0], [64.7, 343.0], [64.8, 344.0], [64.9, 344.0], [65.0, 345.0], [65.1, 346.0], [65.2, 346.0], [65.3, 347.0], [65.4, 347.0], [65.5, 348.0], [65.6, 348.0], [65.7, 349.0], [65.8, 350.0], [65.9, 351.0], [66.0, 351.0], [66.1, 352.0], [66.2, 352.0], [66.3, 353.0], [66.4, 354.0], [66.5, 354.0], [66.6, 355.0], [66.7, 356.0], [66.8, 356.0], [66.9, 357.0], [67.0, 357.0], [67.1, 358.0], [67.2, 358.0], [67.3, 359.0], [67.4, 360.0], [67.5, 360.0], [67.6, 361.0], [67.7, 361.0], [67.8, 362.0], [67.9, 362.0], [68.0, 363.0], [68.1, 364.0], [68.2, 364.0], [68.3, 365.0], [68.4, 365.0], [68.5, 366.0], [68.6, 367.0], [68.7, 368.0], [68.8, 369.0], [68.9, 369.0], [69.0, 369.0], [69.1, 370.0], [69.2, 371.0], [69.3, 371.0], [69.4, 371.0], [69.5, 372.0], [69.6, 373.0], [69.7, 373.0], [69.8, 374.0], [69.9, 375.0], [70.0, 376.0], [70.1, 376.0], [70.2, 377.0], [70.3, 378.0], [70.4, 379.0], [70.5, 380.0], [70.6, 380.0], [70.7, 381.0], [70.8, 382.0], [70.9, 383.0], [71.0, 384.0], [71.1, 384.0], [71.2, 385.0], [71.3, 386.0], [71.4, 386.0], [71.5, 387.0], [71.6, 388.0], [71.7, 389.0], [71.8, 389.0], [71.9, 390.0], [72.0, 391.0], [72.1, 392.0], [72.2, 392.0], [72.3, 393.0], [72.4, 394.0], [72.5, 395.0], [72.6, 396.0], [72.7, 396.0], [72.8, 397.0], [72.9, 398.0], [73.0, 399.0], [73.1, 399.0], [73.2, 400.0], [73.3, 401.0], [73.4, 402.0], [73.5, 403.0], [73.6, 405.0], [73.7, 405.0], [73.8, 406.0], [73.9, 407.0], [74.0, 407.0], [74.1, 408.0], [74.2, 408.0], [74.3, 409.0], [74.4, 410.0], [74.5, 411.0], [74.6, 412.0], [74.7, 413.0], [74.8, 413.0], [74.9, 414.0], [75.0, 415.0], [75.1, 416.0], [75.2, 417.0], [75.3, 418.0], [75.4, 418.0], [75.5, 419.0], [75.6, 420.0], [75.7, 420.0], [75.8, 421.0], [75.9, 422.0], [76.0, 423.0], [76.1, 424.0], [76.2, 425.0], [76.3, 426.0], [76.4, 427.0], [76.5, 428.0], [76.6, 430.0], [76.7, 430.0], [76.8, 431.0], [76.9, 432.0], [77.0, 432.0], [77.1, 433.0], [77.2, 434.0], [77.3, 435.0], [77.4, 435.0], [77.5, 436.0], [77.6, 437.0], [77.7, 437.0], [77.8, 438.0], [77.9, 439.0], [78.0, 440.0], [78.1, 440.0], [78.2, 441.0], [78.3, 441.0], [78.4, 442.0], [78.5, 443.0], [78.6, 443.0], [78.7, 444.0], [78.8, 444.0], [78.9, 445.0], [79.0, 445.0], [79.1, 446.0], [79.2, 446.0], [79.3, 447.0], [79.4, 447.0], [79.5, 447.0], [79.6, 448.0], [79.7, 448.0], [79.8, 449.0], [79.9, 450.0], [80.0, 451.0], [80.1, 451.0], [80.2, 451.0], [80.3, 452.0], [80.4, 453.0], [80.5, 453.0], [80.6, 454.0], [80.7, 455.0], [80.8, 455.0], [80.9, 456.0], [81.0, 456.0], [81.1, 457.0], [81.2, 458.0], [81.3, 458.0], [81.4, 459.0], [81.5, 460.0], [81.6, 460.0], [81.7, 461.0], [81.8, 462.0], [81.9, 463.0], [82.0, 464.0], [82.1, 464.0], [82.2, 465.0], [82.3, 465.0], [82.4, 466.0], [82.5, 467.0], [82.6, 467.0], [82.7, 468.0], [82.8, 468.0], [82.9, 469.0], [83.0, 470.0], [83.1, 470.0], [83.2, 471.0], [83.3, 471.0], [83.4, 472.0], [83.5, 473.0], [83.6, 474.0], [83.7, 474.0], [83.8, 475.0], [83.9, 476.0], [84.0, 477.0], [84.1, 477.0], [84.2, 478.0], [84.3, 478.0], [84.4, 479.0], [84.5, 479.0], [84.6, 480.0], [84.7, 481.0], [84.8, 481.0], [84.9, 482.0], [85.0, 483.0], [85.1, 483.0], [85.2, 484.0], [85.3, 484.0], [85.4, 485.0], [85.5, 486.0], [85.6, 487.0], [85.7, 488.0], [85.8, 488.0], [85.9, 489.0], [86.0, 489.0], [86.1, 490.0], [86.2, 490.0], [86.3, 491.0], [86.4, 492.0], [86.5, 493.0], [86.6, 493.0], [86.7, 494.0], [86.8, 495.0], [86.9, 495.0], [87.0, 496.0], [87.1, 496.0], [87.2, 497.0], [87.3, 498.0], [87.4, 498.0], [87.5, 499.0], [87.6, 499.0], [87.7, 500.0], [87.8, 501.0], [87.9, 501.0], [88.0, 502.0], [88.1, 502.0], [88.2, 503.0], [88.3, 503.0], [88.4, 504.0], [88.5, 505.0], [88.6, 505.0], [88.7, 506.0], [88.8, 507.0], [88.9, 508.0], [89.0, 509.0], [89.1, 510.0], [89.2, 510.0], [89.3, 512.0], [89.4, 512.0], [89.5, 513.0], [89.6, 514.0], [89.7, 515.0], [89.8, 515.0], [89.9, 516.0], [90.0, 517.0], [90.1, 518.0], [90.2, 519.0], [90.3, 519.0], [90.4, 520.0], [90.5, 522.0], [90.6, 522.0], [90.7, 523.0], [90.8, 524.0], [90.9, 526.0], [91.0, 527.0], [91.1, 527.0], [91.2, 528.0], [91.3, 529.0], [91.4, 530.0], [91.5, 531.0], [91.6, 532.0], [91.7, 533.0], [91.8, 534.0], [91.9, 535.0], [92.0, 535.0], [92.1, 536.0], [92.2, 537.0], [92.3, 538.0], [92.4, 539.0], [92.5, 540.0], [92.6, 540.0], [92.7, 541.0], [92.8, 541.0], [92.9, 542.0], [93.0, 543.0], [93.1, 544.0], [93.2, 544.0], [93.3, 545.0], [93.4, 546.0], [93.5, 547.0], [93.6, 548.0], [93.7, 549.0], [93.8, 550.0], [93.9, 551.0], [94.0, 552.0], [94.1, 553.0], [94.2, 554.0], [94.3, 554.0], [94.4, 555.0], [94.5, 556.0], [94.6, 557.0], [94.7, 558.0], [94.8, 559.0], [94.9, 560.0], [95.0, 561.0], [95.1, 562.0], [95.2, 563.0], [95.3, 564.0], [95.4, 565.0], [95.5, 566.0], [95.6, 568.0], [95.7, 568.0], [95.8, 570.0], [95.9, 571.0], [96.0, 573.0], [96.1, 575.0], [96.2, 576.0], [96.3, 577.0], [96.4, 579.0], [96.5, 580.0], [96.6, 582.0], [96.7, 584.0], [96.8, 585.0], [96.9, 587.0], [97.0, 588.0], [97.1, 589.0], [97.2, 590.0], [97.3, 593.0], [97.4, 595.0], [97.5, 597.0], [97.6, 598.0], [97.7, 600.0], [97.8, 602.0], [97.9, 604.0], [98.0, 606.0], [98.1, 608.0], [98.2, 612.0], [98.3, 615.0], [98.4, 618.0], [98.5, 620.0], [98.6, 623.0], [98.7, 627.0], [98.8, 630.0], [98.9, 633.0], [99.0, 636.0], [99.1, 640.0], [99.2, 644.0], [99.3, 649.0], [99.4, 654.0], [99.5, 664.0], [99.6, 670.0], [99.7, 682.0], [99.8, 689.0], [99.9, 701.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 6.0, "minX": 0.0, "maxY": 8796.0, "series": [{"data": [[0.0, 262.0], [300.0, 2986.0], [600.0, 389.0], [700.0, 16.0], [100.0, 815.0], [400.0, 2549.0], [200.0, 8796.0], [800.0, 6.0], [500.0, 1767.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2147.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 15439.0, "series": [{"data": [[0.0, 15439.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2147.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 40.94340974212037, "minX": 1.79685168E12, "maxY": 50.0, "series": [{"data": [[1.79685168E12, 40.94340974212037], [1.79685174E12, 50.0], [1.7968518E12, 49.79359972908906]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968518E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 66.94736842105263, "minX": 3.0, "maxY": 539.8124999999999, "series": [{"data": [[32.0, 191.33333333333331], [33.0, 178.93939393939388], [34.0, 248.76190476190476], [35.0, 267.4516129032258], [36.0, 223.96875], [37.0, 237.73333333333332], [38.0, 256.60606060606057], [39.0, 235.89655172413794], [40.0, 332.53846153846155], [41.0, 419.1111111111111], [42.0, 538.8148148148148], [43.0, 402.57142857142856], [44.0, 403.8666666666667], [45.0, 516.3125], [46.0, 539.8124999999999], [47.0, 483.9677419354839], [48.0, 339.3666666666666], [49.0, 319.41379310344826], [3.0, 238.66666666666666], [50.0, 335.18911838177144], [5.0, 250.5], [6.0, 255.0], [7.0, 239.5], [8.0, 320.1666666666667], [9.0, 70.16], [10.0, 70.99999999999999], [11.0, 70.83870967741935], [12.0, 66.94736842105263], [13.0, 69.61538461538461], [14.0, 76.08571428571426], [15.0, 114.75], [16.0, 114.44827586206895], [17.0, 107.73913043478261], [18.0, 142.80769230769232], [19.0, 128.11111111111111], [20.0, 119.12903225806453], [21.0, 147.61111111111103], [22.0, 144.26086956521738], [23.0, 188.5666666666667], [24.0, 211.71428571428572], [25.0, 258.53571428571433], [26.0, 164.9333333333333], [27.0, 173.47058823529412], [28.0, 167.38709677419357], [29.0, 188.73529411764707], [30.0, 181.1875], [31.0, 188.06451612903226]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.49283520982612, 326.7444558171276]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 8282.933333333332, "minX": 1.79685168E12, "maxY": 41001.5, "series": [{"data": [[1.79685168E12, 12880.25], [1.79685174E12, 41001.5], [1.7968518E12, 27245.683333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685168E12, 8282.933333333332], [1.79685174E12, 26367.733333333334], [1.7968518E12, 17521.133333333335]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968518E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 256.5121776504298, "minX": 1.79685168E12, "maxY": 345.7949542837812, "series": [{"data": [[1.79685168E12, 256.5121776504298], [1.79685174E12, 336.1477272727275], [1.7968518E12, 345.7949542837812]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968518E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 256.4860315186242, "minX": 1.79685168E12, "maxY": 345.78699627497514, "series": [{"data": [[1.79685168E12, 256.4860315186242], [1.79685174E12, 336.1371512151232], [1.7968518E12, 345.78699627497514]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968518E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685168E12, "maxY": 3.5186246418338154, "series": [{"data": [[1.79685168E12, 3.5186246418338154], [1.79685174E12, 1.2497749774977462], [1.7968518E12, 0.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968518E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 24.0, "minX": 1.79685168E12, "maxY": 843.0, "series": [{"data": [[1.79685168E12, 843.0], [1.79685174E12, 823.0], [1.7968518E12, 701.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685168E12, 370.7000000000003], [1.79685174E12, 518.1000000000004], [1.7968518E12, 542.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685168E12, 625.0700000000002], [1.79685174E12, 618.0], [1.7968518E12, 661.8600000000006]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685168E12, 480.3499999999999], [1.79685174E12, 554.0], [1.7968518E12, 582.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685168E12, 24.0], [1.79685174E12, 180.0], [1.7968518E12, 171.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685168E12, 259.0], [1.79685174E12, 287.0], [1.7968518E12, 305.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968518E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 56.5, "minX": 5.0, "maxY": 659.0, "series": [{"data": [[5.0, 476.0], [82.0, 609.5], [87.0, 659.0], [90.0, 529.5], [89.0, 534.0], [92.0, 576.5], [94.0, 537.5], [97.0, 466.0], [98.0, 523.0], [99.0, 492.5], [96.0, 499.0], [102.0, 470.5], [101.0, 494.0], [104.0, 455.0], [107.0, 441.0], [106.0, 498.0], [105.0, 503.0], [111.0, 505.0], [110.0, 472.0], [114.0, 456.0], [113.0, 492.0], [117.0, 421.0], [118.0, 458.0], [121.0, 438.0], [123.0, 351.0], [126.0, 408.0], [135.0, 258.5], [128.0, 437.5], [130.0, 364.0], [129.0, 247.0], [136.0, 89.0], [139.0, 235.0], [143.0, 332.5], [137.0, 418.5], [149.0, 118.0], [150.0, 277.5], [148.0, 301.0], [146.0, 312.5], [144.0, 363.0], [151.0, 285.5], [145.0, 270.0], [154.0, 56.5], [152.0, 310.0], [156.0, 283.0], [153.0, 340.0], [155.0, 344.0], [164.0, 194.0], [165.0, 294.0], [166.0, 260.5], [162.0, 249.5], [163.0, 226.0], [167.0, 219.0], [169.0, 279.0], [172.0, 273.0], [168.0, 281.5], [170.0, 250.5], [174.0, 261.0], [173.0, 242.0], [175.0, 240.0], [176.0, 262.0], [177.0, 294.0], [183.0, 236.0], [182.0, 307.0], [191.0, 251.0], [184.0, 267.0], [188.0, 266.0], [189.0, 259.0], [185.0, 277.0], [198.0, 245.0], [194.0, 254.5], [199.0, 240.0], [200.0, 247.0], [203.0, 245.0], [207.0, 238.0], [206.0, 231.0], [212.0, 236.0], [213.0, 245.0], [215.0, 233.0], [221.0, 219.0], [229.0, 224.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 229.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 56.5, "minX": 5.0, "maxY": 659.0, "series": [{"data": [[5.0, 476.0], [82.0, 609.5], [87.0, 659.0], [90.0, 529.5], [89.0, 534.0], [92.0, 576.5], [94.0, 537.5], [97.0, 466.0], [98.0, 523.0], [99.0, 492.5], [96.0, 499.0], [102.0, 470.5], [101.0, 494.0], [104.0, 455.0], [107.0, 441.0], [106.0, 498.0], [105.0, 503.0], [111.0, 505.0], [110.0, 472.0], [114.0, 456.0], [113.0, 492.0], [117.0, 421.0], [118.0, 458.0], [121.0, 438.0], [123.0, 351.0], [126.0, 408.0], [135.0, 258.5], [128.0, 437.5], [130.0, 364.0], [129.0, 247.0], [136.0, 89.0], [139.0, 235.0], [143.0, 332.5], [137.0, 418.5], [149.0, 118.0], [150.0, 277.5], [148.0, 301.0], [146.0, 312.5], [144.0, 363.0], [151.0, 285.5], [145.0, 270.0], [154.0, 56.5], [152.0, 310.0], [156.0, 283.0], [153.0, 340.0], [155.0, 344.0], [164.0, 194.0], [165.0, 294.0], [166.0, 260.5], [162.0, 249.5], [163.0, 226.0], [167.0, 219.0], [169.0, 279.0], [172.0, 273.0], [168.0, 281.5], [170.0, 250.0], [174.0, 261.0], [173.0, 242.0], [175.0, 240.0], [176.0, 262.0], [177.0, 294.0], [183.0, 236.0], [182.0, 307.0], [191.0, 251.0], [184.0, 267.0], [188.0, 266.0], [189.0, 259.0], [185.0, 277.0], [198.0, 245.0], [194.0, 254.5], [199.0, 240.0], [200.0, 247.0], [203.0, 245.0], [207.0, 238.0], [206.0, 231.0], [212.0, 236.0], [213.0, 245.0], [215.0, 233.0], [221.0, 219.0], [229.0, 224.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 229.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 47.36666666666667, "minX": 1.79685168E12, "maxY": 148.13333333333333, "series": [{"data": [[1.79685168E12, 47.36666666666667], [1.79685174E12, 148.13333333333333], [1.7968518E12, 97.6]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968518E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 46.53333333333333, "minX": 1.79685168E12, "maxY": 148.13333333333333, "series": [{"data": [[1.79685168E12, 46.53333333333333], [1.79685174E12, 148.13333333333333], [1.7968518E12, 98.43333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968518E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 46.53333333333333, "minX": 1.79685168E12, "maxY": 148.13333333333333, "series": [{"data": [[1.79685168E12, 46.53333333333333], [1.79685174E12, 148.13333333333333], [1.7968518E12, 98.43333333333334]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968518E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 46.53333333333333, "minX": 1.79685168E12, "maxY": 148.13333333333333, "series": [{"data": [[1.79685168E12, 46.53333333333333], [1.79685174E12, 148.13333333333333], [1.7968518E12, 98.43333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968518E12, "title": "Total Transactions Per Second"}},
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

