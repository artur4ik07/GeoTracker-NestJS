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
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 3248.0, "series": [{"data": [[0.0, 24.0], [0.1, 44.0], [0.2, 51.0], [0.3, 55.0], [0.4, 58.0], [0.5, 63.0], [0.6, 66.0], [0.7, 69.0], [0.8, 71.0], [0.9, 76.0], [1.0, 79.0], [1.1, 81.0], [1.2, 85.0], [1.3, 89.0], [1.4, 94.0], [1.5, 99.0], [1.6, 106.0], [1.7, 115.0], [1.8, 127.0], [1.9, 138.0], [2.0, 150.0], [2.1, 160.0], [2.2, 164.0], [2.3, 167.0], [2.4, 170.0], [2.5, 172.0], [2.6, 173.0], [2.7, 174.0], [2.8, 175.0], [2.9, 177.0], [3.0, 177.0], [3.1, 178.0], [3.2, 179.0], [3.3, 180.0], [3.4, 181.0], [3.5, 182.0], [3.6, 183.0], [3.7, 184.0], [3.8, 185.0], [3.9, 185.0], [4.0, 186.0], [4.1, 186.0], [4.2, 187.0], [4.3, 188.0], [4.4, 189.0], [4.5, 190.0], [4.6, 191.0], [4.7, 192.0], [4.8, 192.0], [4.9, 193.0], [5.0, 194.0], [5.1, 194.0], [5.2, 195.0], [5.3, 196.0], [5.4, 196.0], [5.5, 197.0], [5.6, 197.0], [5.7, 198.0], [5.8, 199.0], [5.9, 199.0], [6.0, 200.0], [6.1, 201.0], [6.2, 201.0], [6.3, 202.0], [6.4, 202.0], [6.5, 203.0], [6.6, 203.0], [6.7, 204.0], [6.8, 204.0], [6.9, 204.0], [7.0, 205.0], [7.1, 205.0], [7.2, 205.0], [7.3, 206.0], [7.4, 206.0], [7.5, 207.0], [7.6, 207.0], [7.7, 207.0], [7.8, 208.0], [7.9, 208.0], [8.0, 208.0], [8.1, 209.0], [8.2, 209.0], [8.3, 209.0], [8.4, 210.0], [8.5, 210.0], [8.6, 210.0], [8.7, 211.0], [8.8, 211.0], [8.9, 211.0], [9.0, 212.0], [9.1, 212.0], [9.2, 212.0], [9.3, 213.0], [9.4, 213.0], [9.5, 213.0], [9.6, 213.0], [9.7, 214.0], [9.8, 214.0], [9.9, 215.0], [10.0, 215.0], [10.1, 215.0], [10.2, 216.0], [10.3, 216.0], [10.4, 216.0], [10.5, 217.0], [10.6, 217.0], [10.7, 217.0], [10.8, 218.0], [10.9, 218.0], [11.0, 218.0], [11.1, 218.0], [11.2, 219.0], [11.3, 219.0], [11.4, 219.0], [11.5, 219.0], [11.6, 220.0], [11.7, 220.0], [11.8, 220.0], [11.9, 220.0], [12.0, 220.0], [12.1, 220.0], [12.2, 221.0], [12.3, 221.0], [12.4, 221.0], [12.5, 222.0], [12.6, 222.0], [12.7, 222.0], [12.8, 222.0], [12.9, 222.0], [13.0, 223.0], [13.1, 223.0], [13.2, 223.0], [13.3, 223.0], [13.4, 223.0], [13.5, 224.0], [13.6, 224.0], [13.7, 224.0], [13.8, 224.0], [13.9, 224.0], [14.0, 225.0], [14.1, 225.0], [14.2, 225.0], [14.3, 225.0], [14.4, 225.0], [14.5, 226.0], [14.6, 226.0], [14.7, 226.0], [14.8, 226.0], [14.9, 226.0], [15.0, 226.0], [15.1, 227.0], [15.2, 227.0], [15.3, 227.0], [15.4, 227.0], [15.5, 228.0], [15.6, 228.0], [15.7, 228.0], [15.8, 228.0], [15.9, 228.0], [16.0, 229.0], [16.1, 229.0], [16.2, 229.0], [16.3, 229.0], [16.4, 229.0], [16.5, 230.0], [16.6, 230.0], [16.7, 230.0], [16.8, 230.0], [16.9, 231.0], [17.0, 231.0], [17.1, 231.0], [17.2, 231.0], [17.3, 232.0], [17.4, 232.0], [17.5, 232.0], [17.6, 232.0], [17.7, 232.0], [17.8, 233.0], [17.9, 233.0], [18.0, 233.0], [18.1, 233.0], [18.2, 234.0], [18.3, 234.0], [18.4, 234.0], [18.5, 234.0], [18.6, 235.0], [18.7, 235.0], [18.8, 235.0], [18.9, 235.0], [19.0, 236.0], [19.1, 236.0], [19.2, 236.0], [19.3, 237.0], [19.4, 237.0], [19.5, 237.0], [19.6, 237.0], [19.7, 237.0], [19.8, 238.0], [19.9, 238.0], [20.0, 238.0], [20.1, 238.0], [20.2, 238.0], [20.3, 239.0], [20.4, 239.0], [20.5, 239.0], [20.6, 239.0], [20.7, 240.0], [20.8, 240.0], [20.9, 240.0], [21.0, 240.0], [21.1, 240.0], [21.2, 241.0], [21.3, 241.0], [21.4, 241.0], [21.5, 241.0], [21.6, 241.0], [21.7, 242.0], [21.8, 242.0], [21.9, 242.0], [22.0, 242.0], [22.1, 242.0], [22.2, 243.0], [22.3, 243.0], [22.4, 243.0], [22.5, 243.0], [22.6, 243.0], [22.7, 243.0], [22.8, 244.0], [22.9, 244.0], [23.0, 244.0], [23.1, 244.0], [23.2, 244.0], [23.3, 244.0], [23.4, 245.0], [23.5, 245.0], [23.6, 245.0], [23.7, 245.0], [23.8, 245.0], [23.9, 245.0], [24.0, 246.0], [24.1, 246.0], [24.2, 246.0], [24.3, 246.0], [24.4, 247.0], [24.5, 247.0], [24.6, 247.0], [24.7, 247.0], [24.8, 247.0], [24.9, 247.0], [25.0, 248.0], [25.1, 248.0], [25.2, 248.0], [25.3, 248.0], [25.4, 248.0], [25.5, 249.0], [25.6, 249.0], [25.7, 249.0], [25.8, 249.0], [25.9, 249.0], [26.0, 249.0], [26.1, 249.0], [26.2, 250.0], [26.3, 250.0], [26.4, 250.0], [26.5, 250.0], [26.6, 250.0], [26.7, 250.0], [26.8, 251.0], [26.9, 251.0], [27.0, 251.0], [27.1, 251.0], [27.2, 251.0], [27.3, 251.0], [27.4, 252.0], [27.5, 252.0], [27.6, 252.0], [27.7, 252.0], [27.8, 252.0], [27.9, 252.0], [28.0, 253.0], [28.1, 253.0], [28.2, 253.0], [28.3, 253.0], [28.4, 253.0], [28.5, 253.0], [28.6, 254.0], [28.7, 254.0], [28.8, 254.0], [28.9, 254.0], [29.0, 254.0], [29.1, 254.0], [29.2, 255.0], [29.3, 255.0], [29.4, 255.0], [29.5, 255.0], [29.6, 255.0], [29.7, 255.0], [29.8, 255.0], [29.9, 256.0], [30.0, 256.0], [30.1, 256.0], [30.2, 256.0], [30.3, 256.0], [30.4, 256.0], [30.5, 256.0], [30.6, 257.0], [30.7, 257.0], [30.8, 257.0], [30.9, 257.0], [31.0, 257.0], [31.1, 258.0], [31.2, 258.0], [31.3, 258.0], [31.4, 258.0], [31.5, 258.0], [31.6, 259.0], [31.7, 259.0], [31.8, 259.0], [31.9, 259.0], [32.0, 259.0], [32.1, 259.0], [32.2, 260.0], [32.3, 260.0], [32.4, 260.0], [32.5, 260.0], [32.6, 260.0], [32.7, 260.0], [32.8, 261.0], [32.9, 261.0], [33.0, 261.0], [33.1, 261.0], [33.2, 261.0], [33.3, 261.0], [33.4, 262.0], [33.5, 262.0], [33.6, 262.0], [33.7, 262.0], [33.8, 262.0], [33.9, 263.0], [34.0, 263.0], [34.1, 263.0], [34.2, 263.0], [34.3, 263.0], [34.4, 263.0], [34.5, 264.0], [34.6, 264.0], [34.7, 264.0], [34.8, 264.0], [34.9, 264.0], [35.0, 264.0], [35.1, 265.0], [35.2, 265.0], [35.3, 265.0], [35.4, 265.0], [35.5, 265.0], [35.6, 266.0], [35.7, 266.0], [35.8, 266.0], [35.9, 266.0], [36.0, 266.0], [36.1, 266.0], [36.2, 267.0], [36.3, 267.0], [36.4, 267.0], [36.5, 267.0], [36.6, 267.0], [36.7, 268.0], [36.8, 268.0], [36.9, 268.0], [37.0, 268.0], [37.1, 268.0], [37.2, 268.0], [37.3, 269.0], [37.4, 269.0], [37.5, 269.0], [37.6, 269.0], [37.7, 269.0], [37.8, 270.0], [37.9, 270.0], [38.0, 270.0], [38.1, 270.0], [38.2, 270.0], [38.3, 270.0], [38.4, 271.0], [38.5, 271.0], [38.6, 271.0], [38.7, 271.0], [38.8, 271.0], [38.9, 272.0], [39.0, 272.0], [39.1, 272.0], [39.2, 272.0], [39.3, 272.0], [39.4, 273.0], [39.5, 273.0], [39.6, 273.0], [39.7, 273.0], [39.8, 273.0], [39.9, 273.0], [40.0, 274.0], [40.1, 274.0], [40.2, 274.0], [40.3, 274.0], [40.4, 274.0], [40.5, 275.0], [40.6, 275.0], [40.7, 275.0], [40.8, 275.0], [40.9, 276.0], [41.0, 276.0], [41.1, 276.0], [41.2, 276.0], [41.3, 276.0], [41.4, 277.0], [41.5, 277.0], [41.6, 277.0], [41.7, 277.0], [41.8, 278.0], [41.9, 278.0], [42.0, 278.0], [42.1, 278.0], [42.2, 279.0], [42.3, 279.0], [42.4, 279.0], [42.5, 279.0], [42.6, 280.0], [42.7, 280.0], [42.8, 280.0], [42.9, 281.0], [43.0, 281.0], [43.1, 281.0], [43.2, 281.0], [43.3, 281.0], [43.4, 282.0], [43.5, 282.0], [43.6, 282.0], [43.7, 282.0], [43.8, 283.0], [43.9, 283.0], [44.0, 283.0], [44.1, 283.0], [44.2, 284.0], [44.3, 284.0], [44.4, 284.0], [44.5, 285.0], [44.6, 285.0], [44.7, 285.0], [44.8, 285.0], [44.9, 286.0], [45.0, 286.0], [45.1, 286.0], [45.2, 287.0], [45.3, 287.0], [45.4, 287.0], [45.5, 287.0], [45.6, 288.0], [45.7, 288.0], [45.8, 288.0], [45.9, 289.0], [46.0, 289.0], [46.1, 289.0], [46.2, 289.0], [46.3, 290.0], [46.4, 290.0], [46.5, 290.0], [46.6, 291.0], [46.7, 291.0], [46.8, 291.0], [46.9, 292.0], [47.0, 292.0], [47.1, 292.0], [47.2, 292.0], [47.3, 293.0], [47.4, 293.0], [47.5, 293.0], [47.6, 294.0], [47.7, 294.0], [47.8, 294.0], [47.9, 295.0], [48.0, 295.0], [48.1, 295.0], [48.2, 296.0], [48.3, 296.0], [48.4, 296.0], [48.5, 297.0], [48.6, 297.0], [48.7, 297.0], [48.8, 298.0], [48.9, 298.0], [49.0, 299.0], [49.1, 299.0], [49.2, 300.0], [49.3, 300.0], [49.4, 301.0], [49.5, 301.0], [49.6, 302.0], [49.7, 302.0], [49.8, 302.0], [49.9, 303.0], [50.0, 303.0], [50.1, 304.0], [50.2, 304.0], [50.3, 304.0], [50.4, 305.0], [50.5, 305.0], [50.6, 306.0], [50.7, 306.0], [50.8, 306.0], [50.9, 306.0], [51.0, 307.0], [51.1, 307.0], [51.2, 308.0], [51.3, 308.0], [51.4, 308.0], [51.5, 309.0], [51.6, 309.0], [51.7, 309.0], [51.8, 310.0], [51.9, 310.0], [52.0, 311.0], [52.1, 311.0], [52.2, 311.0], [52.3, 311.0], [52.4, 312.0], [52.5, 312.0], [52.6, 313.0], [52.7, 313.0], [52.8, 313.0], [52.9, 314.0], [53.0, 314.0], [53.1, 315.0], [53.2, 316.0], [53.3, 316.0], [53.4, 316.0], [53.5, 317.0], [53.6, 317.0], [53.7, 318.0], [53.8, 318.0], [53.9, 318.0], [54.0, 319.0], [54.1, 320.0], [54.2, 320.0], [54.3, 321.0], [54.4, 321.0], [54.5, 322.0], [54.6, 322.0], [54.7, 322.0], [54.8, 323.0], [54.9, 323.0], [55.0, 324.0], [55.1, 324.0], [55.2, 324.0], [55.3, 325.0], [55.4, 325.0], [55.5, 326.0], [55.6, 326.0], [55.7, 327.0], [55.8, 327.0], [55.9, 327.0], [56.0, 328.0], [56.1, 329.0], [56.2, 329.0], [56.3, 329.0], [56.4, 330.0], [56.5, 330.0], [56.6, 331.0], [56.7, 331.0], [56.8, 332.0], [56.9, 332.0], [57.0, 333.0], [57.1, 333.0], [57.2, 333.0], [57.3, 334.0], [57.4, 334.0], [57.5, 334.0], [57.6, 335.0], [57.7, 335.0], [57.8, 335.0], [57.9, 336.0], [58.0, 336.0], [58.1, 336.0], [58.2, 337.0], [58.3, 337.0], [58.4, 338.0], [58.5, 338.0], [58.6, 338.0], [58.7, 339.0], [58.8, 339.0], [58.9, 340.0], [59.0, 340.0], [59.1, 341.0], [59.2, 341.0], [59.3, 341.0], [59.4, 342.0], [59.5, 343.0], [59.6, 343.0], [59.7, 343.0], [59.8, 344.0], [59.9, 344.0], [60.0, 345.0], [60.1, 345.0], [60.2, 346.0], [60.3, 346.0], [60.4, 347.0], [60.5, 347.0], [60.6, 348.0], [60.7, 348.0], [60.8, 349.0], [60.9, 349.0], [61.0, 350.0], [61.1, 350.0], [61.2, 351.0], [61.3, 351.0], [61.4, 352.0], [61.5, 352.0], [61.6, 353.0], [61.7, 354.0], [61.8, 354.0], [61.9, 354.0], [62.0, 355.0], [62.1, 356.0], [62.2, 356.0], [62.3, 356.0], [62.4, 357.0], [62.5, 357.0], [62.6, 358.0], [62.7, 359.0], [62.8, 359.0], [62.9, 360.0], [63.0, 360.0], [63.1, 360.0], [63.2, 361.0], [63.3, 361.0], [63.4, 361.0], [63.5, 362.0], [63.6, 362.0], [63.7, 363.0], [63.8, 363.0], [63.9, 364.0], [64.0, 365.0], [64.1, 365.0], [64.2, 366.0], [64.3, 366.0], [64.4, 366.0], [64.5, 367.0], [64.6, 368.0], [64.7, 368.0], [64.8, 369.0], [64.9, 369.0], [65.0, 370.0], [65.1, 371.0], [65.2, 372.0], [65.3, 372.0], [65.4, 373.0], [65.5, 373.0], [65.6, 374.0], [65.7, 375.0], [65.8, 375.0], [65.9, 376.0], [66.0, 377.0], [66.1, 377.0], [66.2, 378.0], [66.3, 379.0], [66.4, 379.0], [66.5, 380.0], [66.6, 381.0], [66.7, 381.0], [66.8, 382.0], [66.9, 383.0], [67.0, 383.0], [67.1, 384.0], [67.2, 385.0], [67.3, 385.0], [67.4, 386.0], [67.5, 386.0], [67.6, 387.0], [67.7, 388.0], [67.8, 388.0], [67.9, 389.0], [68.0, 389.0], [68.1, 390.0], [68.2, 391.0], [68.3, 391.0], [68.4, 392.0], [68.5, 393.0], [68.6, 393.0], [68.7, 394.0], [68.8, 395.0], [68.9, 395.0], [69.0, 396.0], [69.1, 396.0], [69.2, 397.0], [69.3, 397.0], [69.4, 398.0], [69.5, 399.0], [69.6, 399.0], [69.7, 400.0], [69.8, 400.0], [69.9, 401.0], [70.0, 402.0], [70.1, 403.0], [70.2, 403.0], [70.3, 404.0], [70.4, 405.0], [70.5, 406.0], [70.6, 407.0], [70.7, 407.0], [70.8, 408.0], [70.9, 409.0], [71.0, 410.0], [71.1, 411.0], [71.2, 411.0], [71.3, 412.0], [71.4, 412.0], [71.5, 413.0], [71.6, 414.0], [71.7, 415.0], [71.8, 416.0], [71.9, 416.0], [72.0, 417.0], [72.1, 418.0], [72.2, 419.0], [72.3, 420.0], [72.4, 421.0], [72.5, 421.0], [72.6, 422.0], [72.7, 422.0], [72.8, 423.0], [72.9, 424.0], [73.0, 424.0], [73.1, 425.0], [73.2, 426.0], [73.3, 426.0], [73.4, 427.0], [73.5, 428.0], [73.6, 428.0], [73.7, 429.0], [73.8, 430.0], [73.9, 431.0], [74.0, 431.0], [74.1, 432.0], [74.2, 433.0], [74.3, 433.0], [74.4, 434.0], [74.5, 434.0], [74.6, 436.0], [74.7, 436.0], [74.8, 437.0], [74.9, 437.0], [75.0, 438.0], [75.1, 439.0], [75.2, 440.0], [75.3, 440.0], [75.4, 441.0], [75.5, 441.0], [75.6, 442.0], [75.7, 443.0], [75.8, 443.0], [75.9, 444.0], [76.0, 445.0], [76.1, 446.0], [76.2, 446.0], [76.3, 447.0], [76.4, 448.0], [76.5, 448.0], [76.6, 449.0], [76.7, 450.0], [76.8, 451.0], [76.9, 451.0], [77.0, 452.0], [77.1, 452.0], [77.2, 453.0], [77.3, 454.0], [77.4, 454.0], [77.5, 455.0], [77.6, 456.0], [77.7, 456.0], [77.8, 457.0], [77.9, 458.0], [78.0, 459.0], [78.1, 460.0], [78.2, 460.0], [78.3, 461.0], [78.4, 462.0], [78.5, 463.0], [78.6, 464.0], [78.7, 464.0], [78.8, 465.0], [78.9, 466.0], [79.0, 467.0], [79.1, 468.0], [79.2, 469.0], [79.3, 470.0], [79.4, 471.0], [79.5, 472.0], [79.6, 473.0], [79.7, 473.0], [79.8, 474.0], [79.9, 475.0], [80.0, 476.0], [80.1, 477.0], [80.2, 478.0], [80.3, 479.0], [80.4, 480.0], [80.5, 481.0], [80.6, 481.0], [80.7, 482.0], [80.8, 483.0], [80.9, 484.0], [81.0, 485.0], [81.1, 486.0], [81.2, 487.0], [81.3, 488.0], [81.4, 489.0], [81.5, 490.0], [81.6, 491.0], [81.7, 492.0], [81.8, 492.0], [81.9, 493.0], [82.0, 494.0], [82.1, 495.0], [82.2, 496.0], [82.3, 497.0], [82.4, 498.0], [82.5, 499.0], [82.6, 499.0], [82.7, 500.0], [82.8, 501.0], [82.9, 502.0], [83.0, 503.0], [83.1, 504.0], [83.2, 505.0], [83.3, 506.0], [83.4, 507.0], [83.5, 508.0], [83.6, 509.0], [83.7, 509.0], [83.8, 510.0], [83.9, 511.0], [84.0, 512.0], [84.1, 512.0], [84.2, 513.0], [84.3, 515.0], [84.4, 515.0], [84.5, 516.0], [84.6, 517.0], [84.7, 517.0], [84.8, 518.0], [84.9, 519.0], [85.0, 520.0], [85.1, 521.0], [85.2, 523.0], [85.3, 524.0], [85.4, 525.0], [85.5, 526.0], [85.6, 528.0], [85.7, 528.0], [85.8, 530.0], [85.9, 531.0], [86.0, 532.0], [86.1, 533.0], [86.2, 534.0], [86.3, 535.0], [86.4, 535.0], [86.5, 536.0], [86.6, 537.0], [86.7, 538.0], [86.8, 538.0], [86.9, 539.0], [87.0, 540.0], [87.1, 541.0], [87.2, 542.0], [87.3, 543.0], [87.4, 544.0], [87.5, 545.0], [87.6, 546.0], [87.7, 547.0], [87.8, 548.0], [87.9, 548.0], [88.0, 549.0], [88.1, 550.0], [88.2, 551.0], [88.3, 552.0], [88.4, 553.0], [88.5, 554.0], [88.6, 556.0], [88.7, 557.0], [88.8, 558.0], [88.9, 559.0], [89.0, 560.0], [89.1, 561.0], [89.2, 562.0], [89.3, 563.0], [89.4, 564.0], [89.5, 565.0], [89.6, 566.0], [89.7, 567.0], [89.8, 568.0], [89.9, 569.0], [90.0, 570.0], [90.1, 570.0], [90.2, 571.0], [90.3, 573.0], [90.4, 574.0], [90.5, 575.0], [90.6, 576.0], [90.7, 578.0], [90.8, 579.0], [90.9, 580.0], [91.0, 582.0], [91.1, 584.0], [91.2, 584.0], [91.3, 585.0], [91.4, 587.0], [91.5, 588.0], [91.6, 589.0], [91.7, 590.0], [91.8, 591.0], [91.9, 592.0], [92.0, 593.0], [92.1, 594.0], [92.2, 596.0], [92.3, 597.0], [92.4, 598.0], [92.5, 599.0], [92.6, 600.0], [92.7, 601.0], [92.8, 602.0], [92.9, 603.0], [93.0, 605.0], [93.1, 606.0], [93.2, 607.0], [93.3, 609.0], [93.4, 610.0], [93.5, 611.0], [93.6, 612.0], [93.7, 613.0], [93.8, 615.0], [93.9, 616.0], [94.0, 618.0], [94.1, 620.0], [94.2, 622.0], [94.3, 623.0], [94.4, 625.0], [94.5, 627.0], [94.6, 628.0], [94.7, 629.0], [94.8, 631.0], [94.9, 632.0], [95.0, 633.0], [95.1, 635.0], [95.2, 636.0], [95.3, 637.0], [95.4, 638.0], [95.5, 640.0], [95.6, 641.0], [95.7, 643.0], [95.8, 645.0], [95.9, 646.0], [96.0, 648.0], [96.1, 650.0], [96.2, 653.0], [96.3, 653.0], [96.4, 655.0], [96.5, 656.0], [96.6, 659.0], [96.7, 660.0], [96.8, 662.0], [96.9, 665.0], [97.0, 670.0], [97.1, 674.0], [97.2, 678.0], [97.3, 682.0], [97.4, 685.0], [97.5, 689.0], [97.6, 691.0], [97.7, 694.0], [97.8, 697.0], [97.9, 702.0], [98.0, 708.0], [98.1, 712.0], [98.2, 716.0], [98.3, 719.0], [98.4, 724.0], [98.5, 734.0], [98.6, 747.0], [98.7, 760.0], [98.8, 785.0], [98.9, 809.0], [99.0, 863.0], [99.1, 901.0], [99.2, 1023.0], [99.3, 1068.0], [99.4, 1296.0], [99.5, 1453.0], [99.6, 2023.0], [99.7, 2216.0], [99.8, 2355.0], [99.9, 2913.0], [100.0, 3248.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 6908.0, "series": [{"data": [[0.0, 242.0], [600.0, 855.0], [700.0, 161.0], [800.0, 35.0], [900.0, 12.0], [1000.0, 23.0], [1100.0, 4.0], [1200.0, 11.0], [1300.0, 9.0], [1400.0, 9.0], [1500.0, 3.0], [100.0, 709.0], [1600.0, 5.0], [1700.0, 1.0], [1800.0, 1.0], [1900.0, 2.0], [2000.0, 3.0], [2100.0, 12.0], [2200.0, 10.0], [2300.0, 9.0], [2400.0, 2.0], [2600.0, 2.0], [2700.0, 6.0], [2800.0, 4.0], [2900.0, 4.0], [3000.0, 5.0], [3100.0, 4.0], [200.0, 6908.0], [3200.0, 4.0], [300.0, 3283.0], [400.0, 2078.0], [500.0, 1585.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 77.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 13236.0, "series": [{"data": [[0.0, 13236.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2688.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 77.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.67129071170096, "minX": 1.79684196E12, "maxY": 50.0, "series": [{"data": [[1.79684202E12, 50.0], [1.79684208E12, 47.799638989169694], [1.79684196E12, 46.67129071170096]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684208E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 58.846153846153854, "minX": 2.0, "maxY": 998.0, "series": [{"data": [[32.0, 327.03124999999994], [33.0, 233.64102564102566], [2.0, 740.0], [34.0, 265.5806451612903], [35.0, 252.05405405405406], [36.0, 293.96875], [37.0, 365.1], [38.0, 412.9666666666667], [39.0, 348.0714285714286], [40.0, 326.34374999999994], [41.0, 327.73333333333335], [42.0, 308.13513513513516], [43.0, 292.78787878787875], [44.0, 418.04999999999995], [45.0, 453.88888888888897], [46.0, 383.51351351351354], [47.0, 343.5882352941176], [48.0, 412.5714285714285], [49.0, 532.85], [3.0, 998.0], [50.0, 366.8807938109649], [5.0, 822.0], [6.0, 922.0], [7.0, 755.0], [8.0, 507.25], [9.0, 58.846153846153854], [10.0, 324.0909090909091], [11.0, 143.61904761904762], [12.0, 135.51612903225805], [13.0, 88.94444444444446], [14.0, 111.06060606060608], [15.0, 68.09999999999998], [16.0, 144.41666666666666], [17.0, 276.3636363636364], [18.0, 343.2857142857143], [19.0, 301.99999999999994], [20.0, 161.38461538461542], [21.0, 99.52000000000001], [22.0, 156.72500000000002], [23.0, 260.6666666666667], [24.0, 401.7692307692308], [25.0, 458.25], [26.0, 355.72727272727275], [27.0, 339.28], [28.0, 211.6470588235294], [29.0, 239.7741935483871], [30.0, 265.31034482758616], [31.0, 388.2222222222222]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.54415349040666, 360.18186363352373]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1643.5333333333333, "minX": 1.79684196E12, "maxY": 40663.6, "series": [{"data": [[1.79684202E12, 40663.6], [1.79684208E12, 2555.75], [1.79684196E12, 30593.1]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684202E12, 26151.166666666668], [1.79684208E12, 1643.5333333333333], [1.79684196E12, 19674.933333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684208E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 340.04571752694227, "minX": 1.79684196E12, "maxY": 771.1895306859205, "series": [{"data": [[1.79684202E12, 340.04571752694227], [1.79684208E12, 771.1895306859205], [1.79684196E12, 352.61278648974627]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684208E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 340.0368689733391, "minX": 1.79684196E12, "maxY": 771.184115523466, "series": [{"data": [[1.79684202E12, 340.0368689733391], [1.79684208E12, 771.184115523466], [1.79684196E12, 352.5903196622445]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684208E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684196E12, "maxY": 1.6179131483715292, "series": [{"data": [[1.79684202E12, 1.1111741349971604], [1.79684208E12, 0.0], [1.79684196E12, 1.6179131483715292]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684208E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 24.0, "minX": 1.79684196E12, "maxY": 3248.0, "series": [{"data": [[1.79684202E12, 811.0], [1.79684208E12, 3248.0], [1.79684196E12, 903.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684202E12, 550.0], [1.79684208E12, 2149.0], [1.79684196E12, 574.6999999999998]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684202E12, 697.0], [1.79684208E12, 3171.4000000000005], [1.79684196E12, 728.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684202E12, 600.1999999999989], [1.79684208E12, 2683.25], [1.79684196E12, 635.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684202E12, 160.0], [1.79684208E12, 238.0], [1.79684196E12, 24.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684202E12, 287.0], [1.79684208E12, 445.5], [1.79684196E12, 313.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684208E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 152.0, "minX": 16.0, "maxY": 3038.0, "series": [{"data": [[16.0, 2141.5], [23.0, 3038.0], [27.0, 1296.0], [33.0, 152.0], [45.0, 1010.0], [48.0, 1781.5], [76.0, 663.0], [80.0, 599.0], [81.0, 598.0], [86.0, 607.0], [88.0, 600.0], [92.0, 394.0], [102.0, 339.5], [107.0, 334.5], [105.0, 535.0], [106.0, 563.5], [104.0, 332.5], [111.0, 315.0], [113.0, 425.5], [114.0, 409.5], [115.0, 388.0], [116.0, 357.0], [117.0, 394.0], [119.0, 441.0], [120.0, 426.0], [123.0, 245.0], [124.0, 359.0], [126.0, 301.5], [127.0, 366.0], [125.0, 296.0], [128.0, 192.5], [135.0, 330.0], [133.0, 345.5], [129.0, 346.0], [131.0, 360.0], [132.0, 312.0], [136.0, 311.5], [139.0, 379.0], [138.0, 342.0], [142.0, 336.5], [137.0, 291.5], [141.0, 261.0], [147.0, 288.0], [145.0, 297.5], [149.0, 271.0], [151.0, 280.0], [148.0, 290.0], [152.0, 283.0], [159.0, 278.5], [158.0, 322.0], [156.0, 256.5], [154.0, 274.5], [153.0, 286.0], [155.0, 273.0], [157.0, 313.0], [167.0, 204.5], [163.0, 197.0], [161.0, 335.0], [160.0, 311.5], [164.0, 267.5], [165.0, 282.5], [162.0, 362.5], [166.0, 267.0], [170.0, 274.5], [172.0, 261.0], [171.0, 229.0], [183.0, 267.0], [176.0, 232.0], [188.0, 251.0], [185.0, 271.0], [190.0, 231.0], [191.0, 253.0], [195.0, 223.0], [194.0, 242.5], [192.0, 222.0], [205.0, 234.0], [200.0, 240.0], [206.0, 234.0], [208.0, 223.5], [239.0, 185.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 239.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 151.0, "minX": 16.0, "maxY": 3038.0, "series": [{"data": [[16.0, 2141.5], [23.0, 3038.0], [27.0, 1296.0], [33.0, 151.0], [45.0, 1010.0], [48.0, 1781.5], [76.0, 663.0], [80.0, 599.0], [81.0, 598.0], [86.0, 607.0], [88.0, 600.0], [92.0, 394.0], [102.0, 339.5], [107.0, 334.5], [105.0, 535.0], [106.0, 563.5], [104.0, 332.5], [111.0, 315.0], [113.0, 425.5], [114.0, 409.5], [115.0, 388.0], [116.0, 357.0], [117.0, 394.0], [119.0, 441.0], [120.0, 426.0], [123.0, 245.0], [124.0, 359.0], [126.0, 301.5], [127.0, 366.0], [125.0, 296.0], [128.0, 192.5], [135.0, 330.0], [133.0, 345.5], [129.0, 346.0], [131.0, 360.0], [132.0, 312.0], [136.0, 311.5], [139.0, 379.0], [138.0, 342.0], [142.0, 336.5], [137.0, 291.5], [141.0, 261.0], [147.0, 287.0], [145.0, 297.5], [149.0, 270.0], [151.0, 280.0], [148.0, 290.0], [152.0, 283.0], [159.0, 278.5], [158.0, 322.0], [156.0, 256.5], [154.0, 274.5], [153.0, 286.0], [155.0, 273.0], [157.0, 313.0], [167.0, 204.5], [163.0, 197.0], [161.0, 335.0], [160.0, 311.5], [164.0, 267.5], [165.0, 282.5], [162.0, 362.5], [166.0, 267.0], [170.0, 274.5], [172.0, 261.0], [171.0, 229.0], [183.0, 267.0], [176.0, 232.0], [188.0, 251.0], [185.0, 271.0], [190.0, 231.0], [191.0, 253.0], [195.0, 223.0], [194.0, 242.5], [192.0, 222.0], [205.0, 234.0], [200.0, 240.0], [206.0, 234.0], [208.0, 223.5], [239.0, 185.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 239.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 8.4, "minX": 1.79684196E12, "maxY": 146.91666666666666, "series": [{"data": [[1.79684202E12, 146.91666666666666], [1.79684208E12, 8.4], [1.79684196E12, 111.36666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684208E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 9.233333333333333, "minX": 1.79684196E12, "maxY": 146.91666666666666, "series": [{"data": [[1.79684202E12, 146.91666666666666], [1.79684208E12, 9.233333333333333], [1.79684196E12, 110.53333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684208E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 9.233333333333333, "minX": 1.79684196E12, "maxY": 146.91666666666666, "series": [{"data": [[1.79684202E12, 146.91666666666666], [1.79684208E12, 9.233333333333333], [1.79684196E12, 110.53333333333333]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684208E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 9.233333333333333, "minX": 1.79684196E12, "maxY": 146.91666666666666, "series": [{"data": [[1.79684202E12, 146.91666666666666], [1.79684208E12, 9.233333333333333], [1.79684196E12, 110.53333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684208E12, "title": "Total Transactions Per Second"}},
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

