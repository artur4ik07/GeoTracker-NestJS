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
        data: {"result": {"minY": 22.0, "minX": 0.0, "maxY": 1057.0, "series": [{"data": [[0.0, 22.0], [0.1, 34.0], [0.2, 42.0], [0.3, 55.0], [0.4, 61.0], [0.5, 67.0], [0.6, 75.0], [0.7, 81.0], [0.8, 86.0], [0.9, 89.0], [1.0, 91.0], [1.1, 93.0], [1.2, 95.0], [1.3, 98.0], [1.4, 101.0], [1.5, 101.0], [1.6, 103.0], [1.7, 104.0], [1.8, 105.0], [1.9, 107.0], [2.0, 108.0], [2.1, 110.0], [2.2, 112.0], [2.3, 113.0], [2.4, 114.0], [2.5, 116.0], [2.6, 118.0], [2.7, 121.0], [2.8, 122.0], [2.9, 124.0], [3.0, 126.0], [3.1, 128.0], [3.2, 129.0], [3.3, 131.0], [3.4, 132.0], [3.5, 133.0], [3.6, 134.0], [3.7, 136.0], [3.8, 139.0], [3.9, 141.0], [4.0, 143.0], [4.1, 144.0], [4.2, 145.0], [4.3, 147.0], [4.4, 148.0], [4.5, 150.0], [4.6, 151.0], [4.7, 153.0], [4.8, 153.0], [4.9, 154.0], [5.0, 155.0], [5.1, 156.0], [5.2, 157.0], [5.3, 157.0], [5.4, 158.0], [5.5, 159.0], [5.6, 160.0], [5.7, 161.0], [5.8, 161.0], [5.9, 162.0], [6.0, 163.0], [6.1, 164.0], [6.2, 165.0], [6.3, 166.0], [6.4, 167.0], [6.5, 168.0], [6.6, 169.0], [6.7, 169.0], [6.8, 170.0], [6.9, 172.0], [7.0, 172.0], [7.1, 173.0], [7.2, 174.0], [7.3, 175.0], [7.4, 176.0], [7.5, 176.0], [7.6, 177.0], [7.7, 178.0], [7.8, 178.0], [7.9, 179.0], [8.0, 180.0], [8.1, 180.0], [8.2, 181.0], [8.3, 182.0], [8.4, 183.0], [8.5, 184.0], [8.6, 185.0], [8.7, 186.0], [8.8, 187.0], [8.9, 188.0], [9.0, 190.0], [9.1, 190.0], [9.2, 191.0], [9.3, 192.0], [9.4, 193.0], [9.5, 194.0], [9.6, 195.0], [9.7, 195.0], [9.8, 196.0], [9.9, 197.0], [10.0, 197.0], [10.1, 198.0], [10.2, 199.0], [10.3, 199.0], [10.4, 200.0], [10.5, 201.0], [10.6, 201.0], [10.7, 203.0], [10.8, 204.0], [10.9, 205.0], [11.0, 205.0], [11.1, 206.0], [11.2, 207.0], [11.3, 208.0], [11.4, 209.0], [11.5, 211.0], [11.6, 212.0], [11.7, 213.0], [11.8, 214.0], [11.9, 214.0], [12.0, 215.0], [12.1, 216.0], [12.2, 216.0], [12.3, 218.0], [12.4, 218.0], [12.5, 219.0], [12.6, 220.0], [12.7, 220.0], [12.8, 222.0], [12.9, 223.0], [13.0, 224.0], [13.1, 224.0], [13.2, 225.0], [13.3, 226.0], [13.4, 227.0], [13.5, 228.0], [13.6, 228.0], [13.7, 229.0], [13.8, 230.0], [13.9, 230.0], [14.0, 231.0], [14.1, 231.0], [14.2, 232.0], [14.3, 233.0], [14.4, 233.0], [14.5, 234.0], [14.6, 235.0], [14.7, 236.0], [14.8, 237.0], [14.9, 237.0], [15.0, 238.0], [15.1, 238.0], [15.2, 239.0], [15.3, 240.0], [15.4, 240.0], [15.5, 241.0], [15.6, 241.0], [15.7, 242.0], [15.8, 242.0], [15.9, 243.0], [16.0, 244.0], [16.1, 244.0], [16.2, 245.0], [16.3, 246.0], [16.4, 246.0], [16.5, 247.0], [16.6, 248.0], [16.7, 248.0], [16.8, 249.0], [16.9, 249.0], [17.0, 250.0], [17.1, 250.0], [17.2, 251.0], [17.3, 252.0], [17.4, 253.0], [17.5, 254.0], [17.6, 254.0], [17.7, 255.0], [17.8, 256.0], [17.9, 256.0], [18.0, 257.0], [18.1, 258.0], [18.2, 259.0], [18.3, 259.0], [18.4, 260.0], [18.5, 261.0], [18.6, 261.0], [18.7, 262.0], [18.8, 263.0], [18.9, 263.0], [19.0, 264.0], [19.1, 264.0], [19.2, 265.0], [19.3, 266.0], [19.4, 266.0], [19.5, 266.0], [19.6, 267.0], [19.7, 267.0], [19.8, 268.0], [19.9, 268.0], [20.0, 269.0], [20.1, 269.0], [20.2, 270.0], [20.3, 270.0], [20.4, 271.0], [20.5, 271.0], [20.6, 272.0], [20.7, 272.0], [20.8, 273.0], [20.9, 273.0], [21.0, 274.0], [21.1, 274.0], [21.2, 275.0], [21.3, 276.0], [21.4, 276.0], [21.5, 277.0], [21.6, 277.0], [21.7, 278.0], [21.8, 278.0], [21.9, 279.0], [22.0, 279.0], [22.1, 280.0], [22.2, 280.0], [22.3, 281.0], [22.4, 281.0], [22.5, 282.0], [22.6, 282.0], [22.7, 283.0], [22.8, 283.0], [22.9, 284.0], [23.0, 284.0], [23.1, 285.0], [23.2, 285.0], [23.3, 286.0], [23.4, 287.0], [23.5, 287.0], [23.6, 288.0], [23.7, 288.0], [23.8, 289.0], [23.9, 290.0], [24.0, 291.0], [24.1, 291.0], [24.2, 292.0], [24.3, 292.0], [24.4, 293.0], [24.5, 293.0], [24.6, 294.0], [24.7, 294.0], [24.8, 295.0], [24.9, 296.0], [25.0, 296.0], [25.1, 297.0], [25.2, 298.0], [25.3, 298.0], [25.4, 299.0], [25.5, 299.0], [25.6, 300.0], [25.7, 300.0], [25.8, 301.0], [25.9, 301.0], [26.0, 302.0], [26.1, 302.0], [26.2, 303.0], [26.3, 303.0], [26.4, 303.0], [26.5, 304.0], [26.6, 304.0], [26.7, 304.0], [26.8, 305.0], [26.9, 305.0], [27.0, 306.0], [27.1, 306.0], [27.2, 306.0], [27.3, 307.0], [27.4, 307.0], [27.5, 308.0], [27.6, 308.0], [27.7, 308.0], [27.8, 309.0], [27.9, 309.0], [28.0, 309.0], [28.1, 310.0], [28.2, 310.0], [28.3, 310.0], [28.4, 311.0], [28.5, 311.0], [28.6, 311.0], [28.7, 312.0], [28.8, 312.0], [28.9, 312.0], [29.0, 312.0], [29.1, 313.0], [29.2, 313.0], [29.3, 314.0], [29.4, 314.0], [29.5, 314.0], [29.6, 315.0], [29.7, 315.0], [29.8, 315.0], [29.9, 316.0], [30.0, 316.0], [30.1, 317.0], [30.2, 317.0], [30.3, 318.0], [30.4, 318.0], [30.5, 319.0], [30.6, 319.0], [30.7, 319.0], [30.8, 319.0], [30.9, 320.0], [31.0, 320.0], [31.1, 321.0], [31.2, 321.0], [31.3, 322.0], [31.4, 322.0], [31.5, 322.0], [31.6, 323.0], [31.7, 323.0], [31.8, 324.0], [31.9, 324.0], [32.0, 325.0], [32.1, 325.0], [32.2, 325.0], [32.3, 325.0], [32.4, 326.0], [32.5, 326.0], [32.6, 326.0], [32.7, 327.0], [32.8, 327.0], [32.9, 327.0], [33.0, 327.0], [33.1, 328.0], [33.2, 328.0], [33.3, 328.0], [33.4, 329.0], [33.5, 329.0], [33.6, 329.0], [33.7, 330.0], [33.8, 330.0], [33.9, 330.0], [34.0, 331.0], [34.1, 331.0], [34.2, 331.0], [34.3, 331.0], [34.4, 332.0], [34.5, 332.0], [34.6, 332.0], [34.7, 333.0], [34.8, 333.0], [34.9, 333.0], [35.0, 334.0], [35.1, 334.0], [35.2, 334.0], [35.3, 334.0], [35.4, 335.0], [35.5, 335.0], [35.6, 336.0], [35.7, 336.0], [35.8, 336.0], [35.9, 336.0], [36.0, 337.0], [36.1, 337.0], [36.2, 337.0], [36.3, 338.0], [36.4, 338.0], [36.5, 338.0], [36.6, 338.0], [36.7, 339.0], [36.8, 339.0], [36.9, 339.0], [37.0, 339.0], [37.1, 340.0], [37.2, 340.0], [37.3, 340.0], [37.4, 340.0], [37.5, 341.0], [37.6, 341.0], [37.7, 341.0], [37.8, 341.0], [37.9, 342.0], [38.0, 342.0], [38.1, 342.0], [38.2, 343.0], [38.3, 343.0], [38.4, 343.0], [38.5, 343.0], [38.6, 344.0], [38.7, 344.0], [38.8, 344.0], [38.9, 344.0], [39.0, 345.0], [39.1, 345.0], [39.2, 345.0], [39.3, 345.0], [39.4, 346.0], [39.5, 346.0], [39.6, 346.0], [39.7, 346.0], [39.8, 347.0], [39.9, 347.0], [40.0, 347.0], [40.1, 348.0], [40.2, 348.0], [40.3, 348.0], [40.4, 349.0], [40.5, 349.0], [40.6, 349.0], [40.7, 350.0], [40.8, 350.0], [40.9, 350.0], [41.0, 351.0], [41.1, 351.0], [41.2, 351.0], [41.3, 351.0], [41.4, 351.0], [41.5, 352.0], [41.6, 352.0], [41.7, 352.0], [41.8, 352.0], [41.9, 353.0], [42.0, 353.0], [42.1, 353.0], [42.2, 353.0], [42.3, 354.0], [42.4, 354.0], [42.5, 354.0], [42.6, 354.0], [42.7, 355.0], [42.8, 355.0], [42.9, 355.0], [43.0, 355.0], [43.1, 356.0], [43.2, 356.0], [43.3, 356.0], [43.4, 357.0], [43.5, 357.0], [43.6, 357.0], [43.7, 357.0], [43.8, 358.0], [43.9, 358.0], [44.0, 358.0], [44.1, 358.0], [44.2, 359.0], [44.3, 359.0], [44.4, 359.0], [44.5, 359.0], [44.6, 360.0], [44.7, 360.0], [44.8, 360.0], [44.9, 361.0], [45.0, 361.0], [45.1, 361.0], [45.2, 361.0], [45.3, 362.0], [45.4, 362.0], [45.5, 362.0], [45.6, 362.0], [45.7, 362.0], [45.8, 363.0], [45.9, 363.0], [46.0, 363.0], [46.1, 363.0], [46.2, 364.0], [46.3, 364.0], [46.4, 364.0], [46.5, 364.0], [46.6, 365.0], [46.7, 365.0], [46.8, 365.0], [46.9, 365.0], [47.0, 366.0], [47.1, 366.0], [47.2, 366.0], [47.3, 366.0], [47.4, 367.0], [47.5, 367.0], [47.6, 367.0], [47.7, 367.0], [47.8, 368.0], [47.9, 368.0], [48.0, 368.0], [48.1, 368.0], [48.2, 368.0], [48.3, 369.0], [48.4, 369.0], [48.5, 369.0], [48.6, 369.0], [48.7, 370.0], [48.8, 370.0], [48.9, 370.0], [49.0, 371.0], [49.1, 371.0], [49.2, 371.0], [49.3, 371.0], [49.4, 372.0], [49.5, 372.0], [49.6, 372.0], [49.7, 372.0], [49.8, 373.0], [49.9, 373.0], [50.0, 373.0], [50.1, 373.0], [50.2, 374.0], [50.3, 374.0], [50.4, 374.0], [50.5, 374.0], [50.6, 375.0], [50.7, 375.0], [50.8, 375.0], [50.9, 375.0], [51.0, 376.0], [51.1, 376.0], [51.2, 376.0], [51.3, 376.0], [51.4, 377.0], [51.5, 377.0], [51.6, 377.0], [51.7, 377.0], [51.8, 378.0], [51.9, 378.0], [52.0, 378.0], [52.1, 378.0], [52.2, 379.0], [52.3, 379.0], [52.4, 379.0], [52.5, 379.0], [52.6, 379.0], [52.7, 380.0], [52.8, 380.0], [52.9, 380.0], [53.0, 380.0], [53.1, 381.0], [53.2, 381.0], [53.3, 381.0], [53.4, 382.0], [53.5, 382.0], [53.6, 382.0], [53.7, 382.0], [53.8, 383.0], [53.9, 383.0], [54.0, 383.0], [54.1, 384.0], [54.2, 384.0], [54.3, 384.0], [54.4, 384.0], [54.5, 385.0], [54.6, 385.0], [54.7, 385.0], [54.8, 386.0], [54.9, 386.0], [55.0, 386.0], [55.1, 386.0], [55.2, 387.0], [55.3, 387.0], [55.4, 387.0], [55.5, 387.0], [55.6, 388.0], [55.7, 388.0], [55.8, 388.0], [55.9, 388.0], [56.0, 388.0], [56.1, 389.0], [56.2, 389.0], [56.3, 389.0], [56.4, 389.0], [56.5, 389.0], [56.6, 390.0], [56.7, 390.0], [56.8, 390.0], [56.9, 390.0], [57.0, 391.0], [57.1, 391.0], [57.2, 391.0], [57.3, 392.0], [57.4, 392.0], [57.5, 392.0], [57.6, 392.0], [57.7, 393.0], [57.8, 393.0], [57.9, 393.0], [58.0, 393.0], [58.1, 393.0], [58.2, 394.0], [58.3, 394.0], [58.4, 394.0], [58.5, 394.0], [58.6, 395.0], [58.7, 395.0], [58.8, 395.0], [58.9, 395.0], [59.0, 396.0], [59.1, 396.0], [59.2, 396.0], [59.3, 397.0], [59.4, 397.0], [59.5, 397.0], [59.6, 397.0], [59.7, 398.0], [59.8, 398.0], [59.9, 398.0], [60.0, 398.0], [60.1, 399.0], [60.2, 399.0], [60.3, 399.0], [60.4, 400.0], [60.5, 400.0], [60.6, 400.0], [60.7, 400.0], [60.8, 401.0], [60.9, 401.0], [61.0, 401.0], [61.1, 401.0], [61.2, 402.0], [61.3, 402.0], [61.4, 402.0], [61.5, 402.0], [61.6, 403.0], [61.7, 403.0], [61.8, 403.0], [61.9, 404.0], [62.0, 404.0], [62.1, 404.0], [62.2, 404.0], [62.3, 405.0], [62.4, 405.0], [62.5, 405.0], [62.6, 406.0], [62.7, 406.0], [62.8, 406.0], [62.9, 406.0], [63.0, 407.0], [63.1, 407.0], [63.2, 407.0], [63.3, 408.0], [63.4, 408.0], [63.5, 408.0], [63.6, 408.0], [63.7, 408.0], [63.8, 409.0], [63.9, 409.0], [64.0, 409.0], [64.1, 409.0], [64.2, 410.0], [64.3, 410.0], [64.4, 410.0], [64.5, 411.0], [64.6, 411.0], [64.7, 411.0], [64.8, 412.0], [64.9, 412.0], [65.0, 412.0], [65.1, 412.0], [65.2, 413.0], [65.3, 413.0], [65.4, 413.0], [65.5, 414.0], [65.6, 414.0], [65.7, 414.0], [65.8, 415.0], [65.9, 415.0], [66.0, 415.0], [66.1, 415.0], [66.2, 416.0], [66.3, 416.0], [66.4, 417.0], [66.5, 417.0], [66.6, 417.0], [66.7, 417.0], [66.8, 418.0], [66.9, 418.0], [67.0, 418.0], [67.1, 419.0], [67.2, 419.0], [67.3, 420.0], [67.4, 420.0], [67.5, 420.0], [67.6, 421.0], [67.7, 421.0], [67.8, 421.0], [67.9, 422.0], [68.0, 422.0], [68.1, 422.0], [68.2, 423.0], [68.3, 423.0], [68.4, 423.0], [68.5, 424.0], [68.6, 424.0], [68.7, 424.0], [68.8, 425.0], [68.9, 425.0], [69.0, 425.0], [69.1, 425.0], [69.2, 426.0], [69.3, 426.0], [69.4, 427.0], [69.5, 427.0], [69.6, 427.0], [69.7, 428.0], [69.8, 428.0], [69.9, 428.0], [70.0, 429.0], [70.1, 429.0], [70.2, 429.0], [70.3, 430.0], [70.4, 430.0], [70.5, 430.0], [70.6, 431.0], [70.7, 431.0], [70.8, 431.0], [70.9, 432.0], [71.0, 432.0], [71.1, 433.0], [71.2, 433.0], [71.3, 434.0], [71.4, 434.0], [71.5, 435.0], [71.6, 435.0], [71.7, 436.0], [71.8, 436.0], [71.9, 436.0], [72.0, 437.0], [72.1, 437.0], [72.2, 437.0], [72.3, 438.0], [72.4, 438.0], [72.5, 438.0], [72.6, 439.0], [72.7, 439.0], [72.8, 439.0], [72.9, 440.0], [73.0, 440.0], [73.1, 440.0], [73.2, 441.0], [73.3, 441.0], [73.4, 442.0], [73.5, 442.0], [73.6, 443.0], [73.7, 443.0], [73.8, 443.0], [73.9, 443.0], [74.0, 444.0], [74.1, 444.0], [74.2, 445.0], [74.3, 445.0], [74.4, 445.0], [74.5, 445.0], [74.6, 446.0], [74.7, 446.0], [74.8, 447.0], [74.9, 447.0], [75.0, 448.0], [75.1, 448.0], [75.2, 448.0], [75.3, 449.0], [75.4, 449.0], [75.5, 449.0], [75.6, 450.0], [75.7, 450.0], [75.8, 450.0], [75.9, 450.0], [76.0, 451.0], [76.1, 451.0], [76.2, 451.0], [76.3, 452.0], [76.4, 452.0], [76.5, 452.0], [76.6, 453.0], [76.7, 453.0], [76.8, 453.0], [76.9, 454.0], [77.0, 454.0], [77.1, 454.0], [77.2, 455.0], [77.3, 455.0], [77.4, 456.0], [77.5, 456.0], [77.6, 457.0], [77.7, 457.0], [77.8, 458.0], [77.9, 458.0], [78.0, 458.0], [78.1, 459.0], [78.2, 460.0], [78.3, 460.0], [78.4, 461.0], [78.5, 461.0], [78.6, 462.0], [78.7, 462.0], [78.8, 463.0], [78.9, 463.0], [79.0, 464.0], [79.1, 465.0], [79.2, 465.0], [79.3, 466.0], [79.4, 467.0], [79.5, 467.0], [79.6, 468.0], [79.7, 468.0], [79.8, 469.0], [79.9, 470.0], [80.0, 470.0], [80.1, 471.0], [80.2, 472.0], [80.3, 472.0], [80.4, 473.0], [80.5, 474.0], [80.6, 474.0], [80.7, 475.0], [80.8, 475.0], [80.9, 476.0], [81.0, 476.0], [81.1, 477.0], [81.2, 477.0], [81.3, 477.0], [81.4, 478.0], [81.5, 478.0], [81.6, 479.0], [81.7, 479.0], [81.8, 480.0], [81.9, 480.0], [82.0, 481.0], [82.1, 481.0], [82.2, 482.0], [82.3, 482.0], [82.4, 483.0], [82.5, 483.0], [82.6, 484.0], [82.7, 484.0], [82.8, 485.0], [82.9, 485.0], [83.0, 486.0], [83.1, 486.0], [83.2, 487.0], [83.3, 488.0], [83.4, 489.0], [83.5, 489.0], [83.6, 490.0], [83.7, 491.0], [83.8, 491.0], [83.9, 492.0], [84.0, 492.0], [84.1, 493.0], [84.2, 494.0], [84.3, 494.0], [84.4, 495.0], [84.5, 495.0], [84.6, 496.0], [84.7, 497.0], [84.8, 497.0], [84.9, 498.0], [85.0, 499.0], [85.1, 500.0], [85.2, 501.0], [85.3, 501.0], [85.4, 503.0], [85.5, 504.0], [85.6, 504.0], [85.7, 505.0], [85.8, 506.0], [85.9, 507.0], [86.0, 508.0], [86.1, 509.0], [86.2, 510.0], [86.3, 511.0], [86.4, 511.0], [86.5, 512.0], [86.6, 513.0], [86.7, 514.0], [86.8, 515.0], [86.9, 516.0], [87.0, 517.0], [87.1, 518.0], [87.2, 519.0], [87.3, 520.0], [87.4, 521.0], [87.5, 522.0], [87.6, 523.0], [87.7, 524.0], [87.8, 525.0], [87.9, 526.0], [88.0, 527.0], [88.1, 528.0], [88.2, 529.0], [88.3, 530.0], [88.4, 531.0], [88.5, 532.0], [88.6, 534.0], [88.7, 535.0], [88.8, 536.0], [88.9, 538.0], [89.0, 540.0], [89.1, 542.0], [89.2, 543.0], [89.3, 544.0], [89.4, 546.0], [89.5, 547.0], [89.6, 549.0], [89.7, 551.0], [89.8, 552.0], [89.9, 555.0], [90.0, 556.0], [90.1, 557.0], [90.2, 559.0], [90.3, 560.0], [90.4, 562.0], [90.5, 563.0], [90.6, 566.0], [90.7, 567.0], [90.8, 569.0], [90.9, 570.0], [91.0, 571.0], [91.1, 572.0], [91.2, 574.0], [91.3, 576.0], [91.4, 577.0], [91.5, 579.0], [91.6, 581.0], [91.7, 582.0], [91.8, 583.0], [91.9, 585.0], [92.0, 588.0], [92.1, 589.0], [92.2, 591.0], [92.3, 593.0], [92.4, 595.0], [92.5, 597.0], [92.6, 598.0], [92.7, 601.0], [92.8, 603.0], [92.9, 605.0], [93.0, 607.0], [93.1, 609.0], [93.2, 611.0], [93.3, 613.0], [93.4, 615.0], [93.5, 616.0], [93.6, 618.0], [93.7, 619.0], [93.8, 620.0], [93.9, 622.0], [94.0, 624.0], [94.1, 625.0], [94.2, 626.0], [94.3, 628.0], [94.4, 630.0], [94.5, 632.0], [94.6, 634.0], [94.7, 635.0], [94.8, 636.0], [94.9, 638.0], [95.0, 641.0], [95.1, 643.0], [95.2, 645.0], [95.3, 646.0], [95.4, 648.0], [95.5, 650.0], [95.6, 651.0], [95.7, 653.0], [95.8, 656.0], [95.9, 660.0], [96.0, 664.0], [96.1, 666.0], [96.2, 668.0], [96.3, 672.0], [96.4, 675.0], [96.5, 678.0], [96.6, 681.0], [96.7, 685.0], [96.8, 688.0], [96.9, 692.0], [97.0, 695.0], [97.1, 699.0], [97.2, 703.0], [97.3, 705.0], [97.4, 708.0], [97.5, 711.0], [97.6, 713.0], [97.7, 715.0], [97.8, 718.0], [97.9, 722.0], [98.0, 726.0], [98.1, 734.0], [98.2, 743.0], [98.3, 748.0], [98.4, 756.0], [98.5, 761.0], [98.6, 765.0], [98.7, 773.0], [98.8, 779.0], [98.9, 790.0], [99.0, 800.0], [99.1, 811.0], [99.2, 820.0], [99.3, 826.0], [99.4, 832.0], [99.5, 862.0], [99.6, 879.0], [99.7, 899.0], [99.8, 916.0], [99.9, 941.0], [100.0, 1057.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 5289.0, "series": [{"data": [[0.0, 203.0], [300.0, 5289.0], [600.0, 680.0], [700.0, 287.0], [400.0, 3749.0], [200.0, 2313.0], [100.0, 1371.0], [800.0, 109.0], [900.0, 40.0], [500.0, 1149.0], [1000.0, 3.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2253.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 12940.0, "series": [{"data": [[0.0, 12940.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2253.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 41.87213599408724, "minX": 1.7968677E12, "maxY": 50.0, "series": [{"data": [[1.7968677E12, 41.87213599408724], [1.79686776E12, 50.0], [1.79686782E12, 49.77715117336729]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686782E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 47.07142857142856, "minX": 1.0, "maxY": 552.2727272727273, "series": [{"data": [[2.0, 407.0], [3.0, 410.0], [4.0, 415.0], [5.0, 385.0], [6.0, 381.0], [7.0, 403.875], [8.0, 47.07142857142856], [9.0, 85.55555555555556], [10.0, 99.25], [11.0, 104.74074074074073], [12.0, 88.13793103448276], [13.0, 94.67857142857142], [14.0, 116.74074074074075], [15.0, 124.79166666666666], [16.0, 122.0], [17.0, 172.89473684210526], [18.0, 174.26666666666668], [19.0, 149.49999999999997], [20.0, 146.57142857142856], [21.0, 163.17857142857142], [22.0, 149.66666666666663], [23.0, 193.86363636363635], [24.0, 213.88461538461536], [25.0, 220.75], [26.0, 317.77777777777777], [27.0, 260.6086956521739], [28.0, 227.86666666666667], [29.0, 191.62962962962956], [30.0, 245.25000000000003], [31.0, 256.9230769230769], [32.0, 247.67857142857142], [33.0, 233.65517241379308], [34.0, 227.99999999999997], [35.0, 235.00000000000003], [36.0, 327.40000000000003], [37.0, 416.26666666666665], [38.0, 510.2307692307693], [39.0, 552.2727272727273], [40.0, 502.6451612903227], [41.0, 281.0344827586207], [42.0, 329.1428571428571], [43.0, 382.1153846153845], [44.0, 329.7407407407407], [45.0, 331.66666666666663], [46.0, 324.70370370370375], [47.0, 329.83870967741933], [48.0, 325.78260869565224], [49.0, 414.26315789473676], [50.0, 389.0359213689737], [1.0, 393.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.47173040215888, 378.44474429013394]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 7892.5, "minX": 1.7968677E12, "maxY": 953968.6833333333, "series": [{"data": [[1.7968677E12, 369304.6], [1.79686776E12, 953968.6833333333], [1.79686782E12, 750232.75]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968677E12, 7892.5], [1.79686776E12, 20387.5], [1.79686782E12, 16032.916666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686782E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 332.43678370020086, "minX": 1.7968677E12, "maxY": 428.5537911301859, "series": [{"data": [[1.7968677E12, 342.4667405764971], [1.79686776E12, 428.5537911301859], [1.79686782E12, 332.43678370020086]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686782E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 332.43114426050454, "minX": 1.7968677E12, "maxY": 428.5407725321901, "series": [{"data": [[1.7968677E12, 342.4294161123422], [1.79686776E12, 428.5407725321901], [1.79686782E12, 332.43114426050454]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686782E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968677E12, "maxY": 3.8093126385809377, "series": [{"data": [[1.7968677E12, 3.8093126385809377], [1.79686776E12, 2.0147353361945606], [1.79686782E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686782E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 22.0, "minX": 1.7968677E12, "maxY": 1057.0, "series": [{"data": [[1.7968677E12, 841.0], [1.79686776E12, 1057.0], [1.79686782E12, 715.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968677E12, 508.0], [1.79686776E12, 622.0], [1.79686782E12, 475.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968677E12, 706.8599999999997], [1.79686776E12, 872.0900000000001], [1.79686782E12, 663.039999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968677E12, 597.6500000000001], [1.79686776E12, 710.0], [1.79686782E12, 528.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968677E12, 22.0], [1.79686776E12, 85.0], [1.79686782E12, 90.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968677E12, 348.0], [1.79686776E12, 402.0], [1.79686782E12, 341.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686782E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 179.0, "minX": 54.0, "maxY": 720.0, "series": [{"data": [[54.0, 403.0], [60.0, 564.5], [75.0, 704.5], [72.0, 715.0], [79.0, 525.5], [77.0, 720.0], [76.0, 715.0], [78.0, 499.5], [81.0, 528.0], [90.0, 514.0], [92.0, 593.5], [99.0, 432.0], [104.0, 501.5], [106.0, 389.0], [107.0, 381.0], [105.0, 468.0], [111.0, 477.0], [109.0, 430.0], [108.0, 443.5], [113.0, 213.0], [114.0, 423.0], [112.0, 426.0], [115.0, 467.0], [116.0, 402.5], [117.0, 437.5], [118.0, 408.5], [119.0, 411.5], [121.0, 403.0], [120.0, 386.0], [123.0, 362.0], [122.0, 464.0], [127.0, 382.0], [124.0, 341.5], [125.0, 371.0], [129.0, 353.5], [132.0, 340.5], [128.0, 377.5], [134.0, 334.5], [131.0, 374.5], [133.0, 349.0], [130.0, 389.5], [139.0, 375.5], [137.0, 357.5], [142.0, 357.5], [136.0, 370.5], [140.0, 345.0], [138.0, 388.0], [151.0, 292.0], [147.0, 283.0], [149.0, 279.0], [156.0, 312.5], [159.0, 273.0], [153.0, 312.0], [157.0, 317.0], [161.0, 308.0], [173.0, 269.0], [170.0, 292.5], [182.0, 277.0], [178.0, 248.0], [185.0, 200.0], [184.0, 251.5], [194.0, 241.5], [219.0, 198.0], [217.0, 212.0], [229.0, 179.0], [245.0, 186.0], [243.0, 182.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 245.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 179.0, "minX": 54.0, "maxY": 720.0, "series": [{"data": [[54.0, 403.0], [60.0, 564.5], [75.0, 704.5], [72.0, 715.0], [79.0, 525.5], [77.0, 720.0], [76.0, 715.0], [78.0, 499.5], [81.0, 528.0], [90.0, 514.0], [92.0, 593.5], [99.0, 432.0], [104.0, 501.5], [106.0, 389.0], [107.0, 381.0], [105.0, 468.0], [111.0, 477.0], [109.0, 430.0], [108.0, 443.5], [113.0, 213.0], [114.0, 423.0], [112.0, 426.0], [115.0, 467.0], [116.0, 402.5], [117.0, 437.5], [118.0, 408.5], [119.0, 411.5], [121.0, 403.0], [120.0, 386.0], [123.0, 362.0], [122.0, 464.0], [127.0, 382.0], [124.0, 341.5], [125.0, 371.0], [129.0, 353.5], [132.0, 340.5], [128.0, 377.5], [134.0, 334.0], [131.0, 374.5], [133.0, 349.0], [130.0, 389.5], [139.0, 375.5], [137.0, 357.5], [142.0, 357.5], [136.0, 370.5], [140.0, 345.0], [138.0, 388.0], [151.0, 292.0], [147.0, 283.0], [149.0, 279.0], [156.0, 312.5], [159.0, 273.0], [153.0, 312.0], [157.0, 317.0], [161.0, 308.0], [173.0, 269.0], [170.0, 292.5], [182.0, 277.0], [178.0, 248.0], [185.0, 200.0], [184.0, 251.5], [194.0, 241.5], [219.0, 198.0], [217.0, 212.0], [229.0, 179.0], [245.0, 186.0], [243.0, 182.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 245.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 45.916666666666664, "minX": 1.7968677E12, "maxY": 116.51666666666667, "series": [{"data": [[1.7968677E12, 45.916666666666664], [1.79686776E12, 116.51666666666667], [1.79686782E12, 90.78333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686782E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 45.1, "minX": 1.7968677E12, "maxY": 116.5, "series": [{"data": [[1.7968677E12, 45.1], [1.79686776E12, 116.5], [1.79686782E12, 91.61666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686782E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 45.1, "minX": 1.7968677E12, "maxY": 116.5, "series": [{"data": [[1.7968677E12, 45.1], [1.79686776E12, 116.5], [1.79686782E12, 91.61666666666666]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686782E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 45.1, "minX": 1.7968677E12, "maxY": 116.5, "series": [{"data": [[1.7968677E12, 45.1], [1.79686776E12, 116.5], [1.79686782E12, 91.61666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686782E12, "title": "Total Transactions Per Second"}},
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

