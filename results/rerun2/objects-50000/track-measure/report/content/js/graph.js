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
        data: {"result": {"minY": 17.0, "minX": 0.0, "maxY": 2730.0, "series": [{"data": [[0.0, 17.0], [0.1, 28.0], [0.2, 46.0], [0.3, 53.0], [0.4, 64.0], [0.5, 69.0], [0.6, 74.0], [0.7, 77.0], [0.8, 80.0], [0.9, 83.0], [1.0, 88.0], [1.1, 91.0], [1.2, 93.0], [1.3, 97.0], [1.4, 100.0], [1.5, 103.0], [1.6, 107.0], [1.7, 110.0], [1.8, 113.0], [1.9, 117.0], [2.0, 119.0], [2.1, 122.0], [2.2, 124.0], [2.3, 127.0], [2.4, 129.0], [2.5, 132.0], [2.6, 135.0], [2.7, 138.0], [2.8, 141.0], [2.9, 143.0], [3.0, 147.0], [3.1, 147.0], [3.2, 148.0], [3.3, 150.0], [3.4, 151.0], [3.5, 153.0], [3.6, 155.0], [3.7, 157.0], [3.8, 159.0], [3.9, 161.0], [4.0, 162.0], [4.1, 163.0], [4.2, 165.0], [4.3, 166.0], [4.4, 166.0], [4.5, 168.0], [4.6, 169.0], [4.7, 172.0], [4.8, 174.0], [4.9, 175.0], [5.0, 175.0], [5.1, 177.0], [5.2, 178.0], [5.3, 179.0], [5.4, 182.0], [5.5, 183.0], [5.6, 183.0], [5.7, 184.0], [5.8, 185.0], [5.9, 186.0], [6.0, 186.0], [6.1, 187.0], [6.2, 189.0], [6.3, 190.0], [6.4, 191.0], [6.5, 192.0], [6.6, 193.0], [6.7, 194.0], [6.8, 195.0], [6.9, 197.0], [7.0, 198.0], [7.1, 199.0], [7.2, 200.0], [7.3, 201.0], [7.4, 202.0], [7.5, 203.0], [7.6, 204.0], [7.7, 205.0], [7.8, 206.0], [7.9, 207.0], [8.0, 208.0], [8.1, 209.0], [8.2, 210.0], [8.3, 210.0], [8.4, 211.0], [8.5, 212.0], [8.6, 212.0], [8.7, 213.0], [8.8, 214.0], [8.9, 215.0], [9.0, 215.0], [9.1, 216.0], [9.2, 216.0], [9.3, 217.0], [9.4, 217.0], [9.5, 218.0], [9.6, 218.0], [9.7, 219.0], [9.8, 220.0], [9.9, 220.0], [10.0, 221.0], [10.1, 221.0], [10.2, 222.0], [10.3, 223.0], [10.4, 223.0], [10.5, 224.0], [10.6, 224.0], [10.7, 225.0], [10.8, 225.0], [10.9, 226.0], [11.0, 227.0], [11.1, 227.0], [11.2, 228.0], [11.3, 228.0], [11.4, 229.0], [11.5, 229.0], [11.6, 230.0], [11.7, 230.0], [11.8, 231.0], [11.9, 231.0], [12.0, 232.0], [12.1, 233.0], [12.2, 233.0], [12.3, 233.0], [12.4, 234.0], [12.5, 234.0], [12.6, 235.0], [12.7, 235.0], [12.8, 236.0], [12.9, 236.0], [13.0, 237.0], [13.1, 237.0], [13.2, 238.0], [13.3, 238.0], [13.4, 239.0], [13.5, 239.0], [13.6, 240.0], [13.7, 240.0], [13.8, 241.0], [13.9, 241.0], [14.0, 242.0], [14.1, 242.0], [14.2, 243.0], [14.3, 243.0], [14.4, 244.0], [14.5, 245.0], [14.6, 245.0], [14.7, 245.0], [14.8, 246.0], [14.9, 246.0], [15.0, 247.0], [15.1, 247.0], [15.2, 248.0], [15.3, 248.0], [15.4, 249.0], [15.5, 249.0], [15.6, 250.0], [15.7, 250.0], [15.8, 251.0], [15.9, 251.0], [16.0, 251.0], [16.1, 252.0], [16.2, 252.0], [16.3, 253.0], [16.4, 253.0], [16.5, 253.0], [16.6, 253.0], [16.7, 254.0], [16.8, 254.0], [16.9, 254.0], [17.0, 254.0], [17.1, 255.0], [17.2, 255.0], [17.3, 256.0], [17.4, 256.0], [17.5, 256.0], [17.6, 256.0], [17.7, 257.0], [17.8, 257.0], [17.9, 257.0], [18.0, 257.0], [18.1, 258.0], [18.2, 258.0], [18.3, 258.0], [18.4, 259.0], [18.5, 259.0], [18.6, 260.0], [18.7, 260.0], [18.8, 260.0], [18.9, 261.0], [19.0, 261.0], [19.1, 261.0], [19.2, 261.0], [19.3, 262.0], [19.4, 262.0], [19.5, 262.0], [19.6, 262.0], [19.7, 263.0], [19.8, 263.0], [19.9, 263.0], [20.0, 263.0], [20.1, 263.0], [20.2, 264.0], [20.3, 264.0], [20.4, 264.0], [20.5, 264.0], [20.6, 265.0], [20.7, 265.0], [20.8, 265.0], [20.9, 266.0], [21.0, 266.0], [21.1, 266.0], [21.2, 266.0], [21.3, 267.0], [21.4, 267.0], [21.5, 267.0], [21.6, 268.0], [21.7, 268.0], [21.8, 269.0], [21.9, 269.0], [22.0, 269.0], [22.1, 270.0], [22.2, 270.0], [22.3, 270.0], [22.4, 271.0], [22.5, 271.0], [22.6, 271.0], [22.7, 272.0], [22.8, 272.0], [22.9, 272.0], [23.0, 273.0], [23.1, 273.0], [23.2, 273.0], [23.3, 274.0], [23.4, 274.0], [23.5, 274.0], [23.6, 275.0], [23.7, 275.0], [23.8, 275.0], [23.9, 275.0], [24.0, 276.0], [24.1, 276.0], [24.2, 276.0], [24.3, 277.0], [24.4, 277.0], [24.5, 277.0], [24.6, 277.0], [24.7, 278.0], [24.8, 278.0], [24.9, 278.0], [25.0, 278.0], [25.1, 279.0], [25.2, 279.0], [25.3, 279.0], [25.4, 280.0], [25.5, 280.0], [25.6, 280.0], [25.7, 281.0], [25.8, 281.0], [25.9, 281.0], [26.0, 281.0], [26.1, 282.0], [26.2, 282.0], [26.3, 282.0], [26.4, 282.0], [26.5, 283.0], [26.6, 283.0], [26.7, 283.0], [26.8, 283.0], [26.9, 284.0], [27.0, 284.0], [27.1, 284.0], [27.2, 284.0], [27.3, 285.0], [27.4, 285.0], [27.5, 286.0], [27.6, 286.0], [27.7, 286.0], [27.8, 286.0], [27.9, 286.0], [28.0, 287.0], [28.1, 287.0], [28.2, 287.0], [28.3, 287.0], [28.4, 288.0], [28.5, 288.0], [28.6, 288.0], [28.7, 288.0], [28.8, 289.0], [28.9, 289.0], [29.0, 289.0], [29.1, 289.0], [29.2, 290.0], [29.3, 290.0], [29.4, 290.0], [29.5, 290.0], [29.6, 291.0], [29.7, 291.0], [29.8, 291.0], [29.9, 291.0], [30.0, 292.0], [30.1, 292.0], [30.2, 292.0], [30.3, 292.0], [30.4, 292.0], [30.5, 293.0], [30.6, 293.0], [30.7, 293.0], [30.8, 293.0], [30.9, 294.0], [31.0, 294.0], [31.1, 294.0], [31.2, 294.0], [31.3, 294.0], [31.4, 295.0], [31.5, 295.0], [31.6, 295.0], [31.7, 295.0], [31.8, 295.0], [31.9, 296.0], [32.0, 296.0], [32.1, 296.0], [32.2, 297.0], [32.3, 297.0], [32.4, 297.0], [32.5, 297.0], [32.6, 297.0], [32.7, 298.0], [32.8, 298.0], [32.9, 298.0], [33.0, 298.0], [33.1, 298.0], [33.2, 299.0], [33.3, 299.0], [33.4, 299.0], [33.5, 299.0], [33.6, 300.0], [33.7, 300.0], [33.8, 300.0], [33.9, 300.0], [34.0, 300.0], [34.1, 301.0], [34.2, 301.0], [34.3, 301.0], [34.4, 302.0], [34.5, 302.0], [34.6, 302.0], [34.7, 302.0], [34.8, 302.0], [34.9, 303.0], [35.0, 303.0], [35.1, 303.0], [35.2, 303.0], [35.3, 303.0], [35.4, 304.0], [35.5, 304.0], [35.6, 304.0], [35.7, 304.0], [35.8, 305.0], [35.9, 305.0], [36.0, 305.0], [36.1, 305.0], [36.2, 306.0], [36.3, 306.0], [36.4, 306.0], [36.5, 307.0], [36.6, 307.0], [36.7, 307.0], [36.8, 307.0], [36.9, 308.0], [37.0, 308.0], [37.1, 308.0], [37.2, 308.0], [37.3, 309.0], [37.4, 309.0], [37.5, 309.0], [37.6, 310.0], [37.7, 310.0], [37.8, 310.0], [37.9, 310.0], [38.0, 311.0], [38.1, 311.0], [38.2, 311.0], [38.3, 311.0], [38.4, 312.0], [38.5, 312.0], [38.6, 312.0], [38.7, 312.0], [38.8, 313.0], [38.9, 313.0], [39.0, 313.0], [39.1, 313.0], [39.2, 314.0], [39.3, 314.0], [39.4, 314.0], [39.5, 314.0], [39.6, 315.0], [39.7, 315.0], [39.8, 315.0], [39.9, 315.0], [40.0, 316.0], [40.1, 316.0], [40.2, 316.0], [40.3, 316.0], [40.4, 317.0], [40.5, 317.0], [40.6, 317.0], [40.7, 317.0], [40.8, 317.0], [40.9, 318.0], [41.0, 318.0], [41.1, 318.0], [41.2, 318.0], [41.3, 319.0], [41.4, 319.0], [41.5, 319.0], [41.6, 320.0], [41.7, 320.0], [41.8, 320.0], [41.9, 320.0], [42.0, 321.0], [42.1, 321.0], [42.2, 321.0], [42.3, 321.0], [42.4, 322.0], [42.5, 322.0], [42.6, 322.0], [42.7, 323.0], [42.8, 323.0], [42.9, 323.0], [43.0, 323.0], [43.1, 323.0], [43.2, 324.0], [43.3, 324.0], [43.4, 324.0], [43.5, 324.0], [43.6, 325.0], [43.7, 325.0], [43.8, 325.0], [43.9, 326.0], [44.0, 326.0], [44.1, 326.0], [44.2, 327.0], [44.3, 327.0], [44.4, 327.0], [44.5, 327.0], [44.6, 328.0], [44.7, 328.0], [44.8, 328.0], [44.9, 328.0], [45.0, 329.0], [45.1, 329.0], [45.2, 329.0], [45.3, 329.0], [45.4, 330.0], [45.5, 330.0], [45.6, 330.0], [45.7, 330.0], [45.8, 331.0], [45.9, 331.0], [46.0, 331.0], [46.1, 331.0], [46.2, 331.0], [46.3, 332.0], [46.4, 332.0], [46.5, 332.0], [46.6, 332.0], [46.7, 333.0], [46.8, 333.0], [46.9, 333.0], [47.0, 333.0], [47.1, 334.0], [47.2, 334.0], [47.3, 334.0], [47.4, 334.0], [47.5, 334.0], [47.6, 334.0], [47.7, 335.0], [47.8, 335.0], [47.9, 335.0], [48.0, 335.0], [48.1, 336.0], [48.2, 336.0], [48.3, 336.0], [48.4, 336.0], [48.5, 337.0], [48.6, 337.0], [48.7, 337.0], [48.8, 337.0], [48.9, 338.0], [49.0, 338.0], [49.1, 338.0], [49.2, 338.0], [49.3, 339.0], [49.4, 339.0], [49.5, 339.0], [49.6, 339.0], [49.7, 339.0], [49.8, 340.0], [49.9, 340.0], [50.0, 340.0], [50.1, 341.0], [50.2, 341.0], [50.3, 341.0], [50.4, 341.0], [50.5, 341.0], [50.6, 342.0], [50.7, 342.0], [50.8, 342.0], [50.9, 343.0], [51.0, 343.0], [51.1, 343.0], [51.2, 343.0], [51.3, 344.0], [51.4, 344.0], [51.5, 344.0], [51.6, 344.0], [51.7, 345.0], [51.8, 345.0], [51.9, 345.0], [52.0, 345.0], [52.1, 345.0], [52.2, 346.0], [52.3, 346.0], [52.4, 346.0], [52.5, 346.0], [52.6, 347.0], [52.7, 347.0], [52.8, 347.0], [52.9, 347.0], [53.0, 348.0], [53.1, 348.0], [53.2, 348.0], [53.3, 348.0], [53.4, 349.0], [53.5, 349.0], [53.6, 349.0], [53.7, 350.0], [53.8, 350.0], [53.9, 350.0], [54.0, 351.0], [54.1, 351.0], [54.2, 351.0], [54.3, 351.0], [54.4, 351.0], [54.5, 352.0], [54.6, 352.0], [54.7, 352.0], [54.8, 352.0], [54.9, 353.0], [55.0, 353.0], [55.1, 353.0], [55.2, 354.0], [55.3, 354.0], [55.4, 354.0], [55.5, 355.0], [55.6, 355.0], [55.7, 355.0], [55.8, 356.0], [55.9, 356.0], [56.0, 356.0], [56.1, 357.0], [56.2, 357.0], [56.3, 357.0], [56.4, 358.0], [56.5, 358.0], [56.6, 358.0], [56.7, 358.0], [56.8, 359.0], [56.9, 359.0], [57.0, 360.0], [57.1, 360.0], [57.2, 360.0], [57.3, 360.0], [57.4, 361.0], [57.5, 361.0], [57.6, 361.0], [57.7, 362.0], [57.8, 362.0], [57.9, 362.0], [58.0, 363.0], [58.1, 363.0], [58.2, 363.0], [58.3, 364.0], [58.4, 364.0], [58.5, 364.0], [58.6, 365.0], [58.7, 365.0], [58.8, 366.0], [58.9, 366.0], [59.0, 366.0], [59.1, 367.0], [59.2, 367.0], [59.3, 368.0], [59.4, 368.0], [59.5, 369.0], [59.6, 369.0], [59.7, 370.0], [59.8, 370.0], [59.9, 370.0], [60.0, 371.0], [60.1, 371.0], [60.2, 371.0], [60.3, 372.0], [60.4, 372.0], [60.5, 372.0], [60.6, 373.0], [60.7, 373.0], [60.8, 373.0], [60.9, 373.0], [61.0, 374.0], [61.1, 374.0], [61.2, 374.0], [61.3, 375.0], [61.4, 375.0], [61.5, 375.0], [61.6, 376.0], [61.7, 376.0], [61.8, 377.0], [61.9, 377.0], [62.0, 377.0], [62.1, 378.0], [62.2, 378.0], [62.3, 379.0], [62.4, 379.0], [62.5, 379.0], [62.6, 380.0], [62.7, 380.0], [62.8, 381.0], [62.9, 381.0], [63.0, 381.0], [63.1, 382.0], [63.2, 382.0], [63.3, 382.0], [63.4, 383.0], [63.5, 383.0], [63.6, 384.0], [63.7, 384.0], [63.8, 384.0], [63.9, 385.0], [64.0, 385.0], [64.1, 385.0], [64.2, 386.0], [64.3, 386.0], [64.4, 387.0], [64.5, 387.0], [64.6, 387.0], [64.7, 388.0], [64.8, 388.0], [64.9, 389.0], [65.0, 389.0], [65.1, 389.0], [65.2, 390.0], [65.3, 390.0], [65.4, 391.0], [65.5, 391.0], [65.6, 391.0], [65.7, 392.0], [65.8, 392.0], [65.9, 393.0], [66.0, 393.0], [66.1, 393.0], [66.2, 394.0], [66.3, 394.0], [66.4, 395.0], [66.5, 395.0], [66.6, 396.0], [66.7, 396.0], [66.8, 396.0], [66.9, 397.0], [67.0, 397.0], [67.1, 398.0], [67.2, 398.0], [67.3, 399.0], [67.4, 399.0], [67.5, 399.0], [67.6, 400.0], [67.7, 400.0], [67.8, 401.0], [67.9, 402.0], [68.0, 402.0], [68.1, 403.0], [68.2, 403.0], [68.3, 404.0], [68.4, 404.0], [68.5, 405.0], [68.6, 405.0], [68.7, 406.0], [68.8, 406.0], [68.9, 407.0], [69.0, 407.0], [69.1, 407.0], [69.2, 408.0], [69.3, 408.0], [69.4, 409.0], [69.5, 409.0], [69.6, 410.0], [69.7, 410.0], [69.8, 411.0], [69.9, 412.0], [70.0, 412.0], [70.1, 412.0], [70.2, 413.0], [70.3, 414.0], [70.4, 414.0], [70.5, 415.0], [70.6, 415.0], [70.7, 416.0], [70.8, 416.0], [70.9, 417.0], [71.0, 418.0], [71.1, 418.0], [71.2, 419.0], [71.3, 419.0], [71.4, 420.0], [71.5, 420.0], [71.6, 421.0], [71.7, 421.0], [71.8, 422.0], [71.9, 422.0], [72.0, 422.0], [72.1, 423.0], [72.2, 424.0], [72.3, 424.0], [72.4, 424.0], [72.5, 425.0], [72.6, 426.0], [72.7, 426.0], [72.8, 427.0], [72.9, 427.0], [73.0, 427.0], [73.1, 428.0], [73.2, 429.0], [73.3, 429.0], [73.4, 429.0], [73.5, 430.0], [73.6, 430.0], [73.7, 431.0], [73.8, 431.0], [73.9, 431.0], [74.0, 432.0], [74.1, 432.0], [74.2, 433.0], [74.3, 433.0], [74.4, 434.0], [74.5, 434.0], [74.6, 435.0], [74.7, 435.0], [74.8, 435.0], [74.9, 436.0], [75.0, 436.0], [75.1, 436.0], [75.2, 437.0], [75.3, 437.0], [75.4, 438.0], [75.5, 438.0], [75.6, 438.0], [75.7, 439.0], [75.8, 439.0], [75.9, 440.0], [76.0, 440.0], [76.1, 441.0], [76.2, 441.0], [76.3, 441.0], [76.4, 442.0], [76.5, 442.0], [76.6, 443.0], [76.7, 443.0], [76.8, 444.0], [76.9, 444.0], [77.0, 445.0], [77.1, 445.0], [77.2, 446.0], [77.3, 446.0], [77.4, 447.0], [77.5, 447.0], [77.6, 448.0], [77.7, 448.0], [77.8, 449.0], [77.9, 449.0], [78.0, 450.0], [78.1, 450.0], [78.2, 451.0], [78.3, 451.0], [78.4, 452.0], [78.5, 452.0], [78.6, 453.0], [78.7, 453.0], [78.8, 454.0], [78.9, 455.0], [79.0, 455.0], [79.1, 456.0], [79.2, 457.0], [79.3, 458.0], [79.4, 458.0], [79.5, 459.0], [79.6, 460.0], [79.7, 461.0], [79.8, 461.0], [79.9, 462.0], [80.0, 463.0], [80.1, 463.0], [80.2, 464.0], [80.3, 465.0], [80.4, 465.0], [80.5, 466.0], [80.6, 467.0], [80.7, 467.0], [80.8, 468.0], [80.9, 468.0], [81.0, 469.0], [81.1, 470.0], [81.2, 470.0], [81.3, 471.0], [81.4, 472.0], [81.5, 473.0], [81.6, 474.0], [81.7, 475.0], [81.8, 476.0], [81.9, 477.0], [82.0, 478.0], [82.1, 479.0], [82.2, 480.0], [82.3, 480.0], [82.4, 481.0], [82.5, 482.0], [82.6, 483.0], [82.7, 484.0], [82.8, 484.0], [82.9, 485.0], [83.0, 486.0], [83.1, 487.0], [83.2, 488.0], [83.3, 490.0], [83.4, 491.0], [83.5, 491.0], [83.6, 492.0], [83.7, 493.0], [83.8, 493.0], [83.9, 495.0], [84.0, 496.0], [84.1, 497.0], [84.2, 498.0], [84.3, 499.0], [84.4, 500.0], [84.5, 500.0], [84.6, 501.0], [84.7, 502.0], [84.8, 503.0], [84.9, 504.0], [85.0, 505.0], [85.1, 506.0], [85.2, 506.0], [85.3, 508.0], [85.4, 508.0], [85.5, 510.0], [85.6, 511.0], [85.7, 512.0], [85.8, 513.0], [85.9, 514.0], [86.0, 515.0], [86.1, 516.0], [86.2, 517.0], [86.3, 518.0], [86.4, 519.0], [86.5, 520.0], [86.6, 521.0], [86.7, 522.0], [86.8, 524.0], [86.9, 525.0], [87.0, 526.0], [87.1, 527.0], [87.2, 529.0], [87.3, 531.0], [87.4, 533.0], [87.5, 534.0], [87.6, 537.0], [87.7, 538.0], [87.8, 540.0], [87.9, 542.0], [88.0, 543.0], [88.1, 545.0], [88.2, 545.0], [88.3, 547.0], [88.4, 550.0], [88.5, 552.0], [88.6, 553.0], [88.7, 557.0], [88.8, 558.0], [88.9, 560.0], [89.0, 563.0], [89.1, 565.0], [89.2, 567.0], [89.3, 568.0], [89.4, 571.0], [89.5, 573.0], [89.6, 576.0], [89.7, 577.0], [89.8, 579.0], [89.9, 581.0], [90.0, 582.0], [90.1, 584.0], [90.2, 585.0], [90.3, 587.0], [90.4, 589.0], [90.5, 591.0], [90.6, 592.0], [90.7, 594.0], [90.8, 595.0], [90.9, 597.0], [91.0, 598.0], [91.1, 600.0], [91.2, 601.0], [91.3, 604.0], [91.4, 605.0], [91.5, 606.0], [91.6, 608.0], [91.7, 609.0], [91.8, 611.0], [91.9, 613.0], [92.0, 614.0], [92.1, 617.0], [92.2, 619.0], [92.3, 620.0], [92.4, 623.0], [92.5, 625.0], [92.6, 628.0], [92.7, 631.0], [92.8, 633.0], [92.9, 634.0], [93.0, 636.0], [93.1, 640.0], [93.2, 641.0], [93.3, 644.0], [93.4, 646.0], [93.5, 648.0], [93.6, 650.0], [93.7, 651.0], [93.8, 654.0], [93.9, 656.0], [94.0, 659.0], [94.1, 661.0], [94.2, 663.0], [94.3, 664.0], [94.4, 666.0], [94.5, 668.0], [94.6, 670.0], [94.7, 673.0], [94.8, 676.0], [94.9, 679.0], [95.0, 683.0], [95.1, 686.0], [95.2, 688.0], [95.3, 691.0], [95.4, 694.0], [95.5, 697.0], [95.6, 699.0], [95.7, 701.0], [95.8, 703.0], [95.9, 705.0], [96.0, 706.0], [96.1, 708.0], [96.2, 710.0], [96.3, 713.0], [96.4, 717.0], [96.5, 720.0], [96.6, 724.0], [96.7, 727.0], [96.8, 732.0], [96.9, 735.0], [97.0, 738.0], [97.1, 742.0], [97.2, 746.0], [97.3, 750.0], [97.4, 756.0], [97.5, 760.0], [97.6, 766.0], [97.7, 772.0], [97.8, 776.0], [97.9, 783.0], [98.0, 791.0], [98.1, 801.0], [98.2, 813.0], [98.3, 822.0], [98.4, 831.0], [98.5, 837.0], [98.6, 844.0], [98.7, 857.0], [98.8, 869.0], [98.9, 888.0], [99.0, 913.0], [99.1, 935.0], [99.2, 1058.0], [99.3, 1110.0], [99.4, 1270.0], [99.5, 1381.0], [99.6, 1674.0], [99.7, 1849.0], [99.8, 2264.0], [99.9, 2396.0], [100.0, 2730.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 5170.0, "series": [{"data": [[0.0, 211.0], [600.0, 691.0], [700.0, 376.0], [800.0, 129.0], [900.0, 30.0], [1000.0, 20.0], [1100.0, 15.0], [1200.0, 15.0], [1300.0, 5.0], [1400.0, 3.0], [1500.0, 4.0], [100.0, 880.0], [1600.0, 14.0], [1700.0, 7.0], [1800.0, 4.0], [1900.0, 6.0], [2000.0, 5.0], [2100.0, 1.0], [2300.0, 15.0], [2200.0, 2.0], [2400.0, 5.0], [2500.0, 7.0], [2600.0, 2.0], [2700.0, 1.0], [200.0, 4014.0], [300.0, 5170.0], [400.0, 2566.0], [500.0, 1017.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 73.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 12860.0, "series": [{"data": [[0.0, 12860.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2282.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 73.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 45.98274922825508, "minX": 1.79686416E12, "maxY": 50.0, "series": [{"data": [[1.79686428E12, 49.272458628841605], [1.79686422E12, 50.0], [1.79686416E12, 45.98274922825508]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686428E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 64.75, "minX": 1.0, "maxY": 467.0, "series": [{"data": [[2.0, 410.0], [3.0, 424.0], [4.0, 436.0], [5.0, 439.0], [6.0, 444.0], [7.0, 391.6666666666667], [8.0, 98.55555555555554], [9.0, 64.75], [10.0, 99.0357142857143], [11.0, 96.84], [12.0, 91.62962962962965], [13.0, 101.29166666666667], [14.0, 136.8076923076923], [15.0, 114.22580645161291], [16.0, 120.11538461538461], [17.0, 126.5357142857143], [18.0, 126.24137931034484], [19.0, 163.72000000000003], [20.0, 178.15000000000003], [21.0, 206.80769230769232], [22.0, 136.38888888888886], [23.0, 138.69444444444446], [24.0, 178.75999999999996], [25.0, 191.66666666666663], [26.0, 300.90000000000003], [27.0, 413.8571428571429], [28.0, 345.1818181818182], [29.0, 322.3333333333333], [30.0, 426.99999999999994], [31.0, 308.17857142857144], [32.0, 245.62962962962962], [33.0, 247.28], [34.0, 288.55999999999995], [35.0, 275.65384615384613], [36.0, 292.33333333333337], [37.0, 302.9130434782609], [38.0, 293.4827586206896], [39.0, 278.86956521739137], [40.0, 349.70000000000005], [41.0, 363.35714285714283], [42.0, 300.75000000000006], [43.0, 303.55172413793105], [44.0, 314.07692307692304], [45.0, 337.1111111111111], [46.0, 365.19047619047615], [47.0, 421.6315789473684], [48.0, 432.58620689655163], [49.0, 378.8275862068966], [50.0, 388.63242670434596], [1.0, 467.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.4650673677293, 378.06046664476133]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 4935.0, "minX": 1.79686416E12, "maxY": 1094016.9666666666, "series": [{"data": [[1.79686428E12, 230916.43333333332], [1.79686422E12, 1094016.9666666666], [1.79686416E12, 751597.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686428E12, 4935.0], [1.79686422E12, 23380.0], [1.79686416E12, 16062.083333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686428E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 350.0884329035779, "minX": 1.79686416E12, "maxY": 489.81501182033105, "series": [{"data": [[1.79686428E12, 489.81501182033105], [1.79686422E12, 373.6883732534929], [1.79686416E12, 350.0884329035779]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686428E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 350.0624659524246, "minX": 1.79686416E12, "maxY": 489.8043735224581, "series": [{"data": [[1.79686428E12, 489.8043735224581], [1.79686422E12, 373.67989021956055], [1.79686416E12, 350.0624659524246]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686428E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79686416E12, "maxY": 1.9104775739967315, "series": [{"data": [[1.79686428E12, 0.0], [1.79686422E12, 1.8440618762475114], [1.79686416E12, 1.9104775739967315]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686428E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 17.0, "minX": 1.79686416E12, "maxY": 2730.0, "series": [{"data": [[1.79686428E12, 2730.0], [1.79686422E12, 1078.0], [1.79686416E12, 843.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686428E12, 724.1000000000001], [1.79686422E12, 597.0], [1.79686416E12, 502.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686428E12, 2393.21], [1.79686422E12, 842.0], [1.79686416E12, 771.6800000000003]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686428E12, 1282.6999999999998], [1.79686422E12, 690.0], [1.79686416E12, 602.5999999999995]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686428E12, 159.0], [1.79686422E12, 94.0], [1.79686416E12, 17.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686428E12, 366.0], [1.79686422E12, 339.0], [1.79686416E12, 335.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686428E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 79.0, "minX": 14.0, "maxY": 2379.0, "series": [{"data": [[14.0, 1839.0], [23.0, 1112.0], [39.0, 2379.0], [43.0, 1286.0], [50.0, 508.0], [54.0, 584.5], [64.0, 652.5], [70.0, 811.5], [68.0, 667.0], [74.0, 663.0], [79.0, 278.0], [76.0, 573.5], [77.0, 579.0], [82.0, 686.5], [80.0, 726.0], [83.0, 541.0], [87.0, 630.0], [89.0, 621.0], [90.0, 346.5], [94.0, 505.5], [96.0, 628.5], [97.0, 506.0], [103.0, 501.0], [104.0, 360.5], [105.0, 437.0], [109.0, 443.0], [113.0, 353.0], [115.0, 372.0], [116.0, 368.5], [119.0, 419.5], [117.0, 335.0], [121.0, 79.0], [122.0, 351.0], [123.0, 339.0], [124.0, 294.0], [126.0, 331.0], [127.0, 527.0], [133.0, 300.5], [132.0, 354.0], [130.0, 357.0], [129.0, 339.0], [128.0, 464.5], [134.0, 417.0], [138.0, 108.5], [136.0, 370.5], [140.0, 341.5], [143.0, 320.0], [139.0, 262.0], [141.0, 345.0], [142.0, 352.5], [137.0, 358.5], [146.0, 344.5], [145.0, 325.5], [147.0, 303.0], [149.0, 282.0], [148.0, 340.5], [144.0, 334.0], [153.0, 330.0], [156.0, 331.5], [158.0, 309.0], [157.0, 305.5], [159.0, 309.0], [152.0, 311.0], [164.0, 331.5], [165.0, 306.0], [167.0, 316.0], [163.0, 348.0], [162.0, 288.5], [161.0, 320.0], [160.0, 285.5], [172.0, 288.0], [168.0, 279.5], [176.0, 267.0], [177.0, 281.5], [185.0, 315.0], [199.0, 185.0], [193.0, 256.5], [209.0, 259.0], [217.0, 234.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 217.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 79.0, "minX": 14.0, "maxY": 2379.0, "series": [{"data": [[14.0, 1839.0], [23.0, 1112.0], [39.0, 2379.0], [43.0, 1286.0], [50.0, 508.0], [54.0, 584.5], [64.0, 652.5], [70.0, 811.5], [68.0, 667.0], [74.0, 663.0], [79.0, 278.0], [76.0, 573.5], [77.0, 579.0], [82.0, 686.5], [80.0, 726.0], [83.0, 541.0], [87.0, 630.0], [89.0, 621.0], [90.0, 346.0], [94.0, 505.5], [96.0, 628.5], [97.0, 506.0], [103.0, 501.0], [104.0, 360.5], [105.0, 437.0], [109.0, 443.0], [113.0, 353.0], [115.0, 372.0], [116.0, 368.5], [119.0, 419.5], [117.0, 335.0], [121.0, 79.0], [122.0, 351.0], [123.0, 339.0], [124.0, 294.0], [126.0, 331.0], [127.0, 527.0], [133.0, 300.5], [132.0, 354.0], [130.0, 357.0], [129.0, 339.0], [128.0, 464.5], [134.0, 417.0], [138.0, 108.5], [136.0, 370.5], [140.0, 341.5], [143.0, 320.0], [139.0, 262.0], [141.0, 345.0], [142.0, 352.5], [137.0, 358.5], [146.0, 344.5], [145.0, 325.5], [147.0, 303.0], [149.0, 282.0], [148.0, 340.5], [144.0, 334.0], [153.0, 330.0], [156.0, 331.5], [158.0, 308.5], [157.0, 305.5], [159.0, 309.0], [152.0, 311.0], [164.0, 331.5], [165.0, 306.0], [167.0, 316.0], [163.0, 348.0], [162.0, 288.5], [161.0, 320.0], [160.0, 285.5], [172.0, 288.0], [168.0, 279.5], [176.0, 267.0], [177.0, 281.5], [185.0, 315.0], [199.0, 185.0], [193.0, 256.5], [209.0, 259.0], [217.0, 234.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 217.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 27.366666666666667, "minX": 1.79686416E12, "maxY": 133.6, "series": [{"data": [[1.79686428E12, 27.366666666666667], [1.79686422E12, 133.6], [1.79686416E12, 92.61666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686428E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 28.2, "minX": 1.79686416E12, "maxY": 133.6, "series": [{"data": [[1.79686428E12, 28.2], [1.79686422E12, 133.6], [1.79686416E12, 91.78333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686428E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 28.2, "minX": 1.79686416E12, "maxY": 133.6, "series": [{"data": [[1.79686428E12, 28.2], [1.79686422E12, 133.6], [1.79686416E12, 91.78333333333333]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686428E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 28.2, "minX": 1.79686416E12, "maxY": 133.6, "series": [{"data": [[1.79686428E12, 28.2], [1.79686422E12, 133.6], [1.79686416E12, 91.78333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686428E12, "title": "Total Transactions Per Second"}},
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

